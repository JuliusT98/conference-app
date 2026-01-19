import { Controller, Get, Post, Body } from '@nestjs/common';
import { TalksService } from './talks.service';
import { CreateTalkDto } from './dto/create-talk.dto';
import type { Talk } from './interfaces/talk.interface';

@Controller('talks')
export class TalksController {
  constructor(private readonly talksService: TalksService) {}

  @Get()
  findAll(): Talk[] {
    console.log('GET Request empfangen: Jemand will die Liste sehen.');
    return this.talksService.getAllTalks();
  }

  @Post()
  create(@Body() createTalkDto: CreateTalkDto): Talk {
    console.log('POST Request empfangen: Neuer Talk wird erstellt:', createTalkDto.title);
    return this.talksService.createTalk(createTalkDto);
  }
}