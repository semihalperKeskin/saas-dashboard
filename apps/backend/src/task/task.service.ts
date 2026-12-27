import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskInput, MoveTaskInput } from './dto/task.dto';
import { UUID } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TaskService {
  constructor(private readonly prisma: PrismaService) {}

  private async checkColumn(columnUUID: string, userId: number) {
    const column = await this.prisma.column.findFirst({
      where: { uuid: columnUUID, board: { userId } },
    });
    if (!column) throw new NotFoundException('Column not found');
  }

  private async checkTask(taskUUID: string, userId: number) {
    const task = await this.prisma.task.findFirst({
      where: { uuid: taskUUID, column: { board: { userId } } },
    });
    if (!task) throw new NotFoundException('Task not found');
  }

  async create(task: CreateTaskInput, userId: number) {
    await this.checkColumn(task.columnUUID, userId);

    return this.prisma.task.create({
      data: {
        content: task.content,
        order: task.order,
        column: {
          connect: { uuid: task.columnUUID },
        },
      },
    });
  }

  async findAll(userId: number) {
    return this.prisma.task.findMany({
      where: {
        column: {
          board: { userId },
        },
      },
      orderBy: { order: 'asc' },
    });
  }

  async move(moveTask: MoveTaskInput, userId: number) {
    const { columnUUID, taskUUID, order, sourceColId, destColId } = moveTask;

    await this.checkColumn(moveTask.columnUUID, userId);
    await this.checkTask(moveTask.taskUUID, userId);

    if (sourceColId != destColId) {
      await this.prisma.task.update({
        where: { uuid: taskUUID },
        data: {
          column: {
            connect: { uuid: columnUUID },
          },
          order: order,
        },
      });
    }

    const tasks = await this.prisma.task.findMany({
      where: { columnId: columnUUID },
      orderBy: { order: 'asc' },
    });

    const fromIndex = tasks.findIndex((t) => t.uuid === taskUUID);
    if (fromIndex === -1) return;

    const [movedTask] = tasks.splice(fromIndex, 1);

    tasks.splice(order, 0, movedTask);

    return await this.prisma.$transaction(
      tasks.map((t, i) =>
        this.prisma.task.update({
          where: { id: t.id },
          data: { order: i },
        }),
      ),
    );
  }

  async remove(taskUUID: UUID, userId: number) {
    await this.checkTask(taskUUID, userId);
    return this.prisma.task.delete({
      where: { uuid: taskUUID },
    });
  }
}
