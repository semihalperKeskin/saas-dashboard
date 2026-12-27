import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { TaskService } from './task.service';
import { UUID } from 'crypto';
import {
  CreateTaskInput,
  CreateTaskSchema,
  MoveTaskInput,
  MoveTaskSchema,
} from '@vizionboard/validation';
import { AuthGuard } from '@nestjs/passport';
import { ZodValidationPipe } from 'src/common/pipes/ZodValidationPipes';

interface RequestWithUser extends Request {
  user: { id: number };
}

@Controller('task')
@UseGuards(AuthGuard('jwt-access'))
export class TaskController {
  constructor(private readonly task: TaskService) {}

  @Get()
  async findAll(@Req() req: RequestWithUser) {
    return this.task.findAll(req.user.id);
  }

  @Post()
  async create(
    @Body(new ZodValidationPipe(CreateTaskSchema)) task: CreateTaskInput,
    @Req() req: RequestWithUser,
  ) {
    return this.task.create(task, req.user.id);
  }

  @Put('move')
  async move(
    @Body(new ZodValidationPipe(MoveTaskSchema)) moveTask: MoveTaskInput,
    @Req() req: RequestWithUser,
  ) {
    return this.task.move(moveTask, req.user.id);
  }

  @Delete(':uuid')
  async remove(
    @Param('uuid', ParseUUIDPipe) uuid: UUID,
    @Req() req: RequestWithUser,
  ) {
    return this.task.remove(uuid, req.user.id);
  }
}
