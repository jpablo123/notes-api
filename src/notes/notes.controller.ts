import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { NotesService } from './notes.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { JwtGuard } from '../auth/jwt.guard';
import { User } from '../auth/user.decorator';
import { AuthUser } from '../auth/types';

@UseGuards(JwtGuard)
@Controller('notes')
export class NotesController {
  constructor(private notesService: NotesService) {}

  @Post()
  create(@User() user: AuthUser, @Body() dto: CreateNoteDto) {
    return this.notesService.create(user.id, dto);
  }

  @Get()
  findAll(@User() user: AuthUser) {
    return this.notesService.findAll(user.id);
  }

  @Get(':id')
  findOne(@User() user: AuthUser, @Param('id') id: string) {
    return this.notesService.findOne(user.id, id);
  }

  @Patch(':id')
  update(@User() user: AuthUser, @Param('id') id: string, @Body() dto: UpdateNoteDto) {
    return this.notesService.update(user.id, id, dto);
  }

  @Delete(':id')
  remove(@User() user: AuthUser, @Param('id') id: string) {
    return this.notesService.remove(user.id, id);
  }
}