import { Injectable } from '@nestjs/common';
import type { Talk } from './interfaces/talk.interface';
import { CreateTalkDto } from './dto/create-talk.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class TalksService {
  private talks: Talk[] = [];

  getAllTalks(): Talk[] {
    return this.talks;
  }

  createTalk(createTalkDto: CreateTalkDto): Talk {
    const newTalk: Talk = {
      id: uuidv4(),
      ...createTalkDto,
      isApproved: false, 
    };
    this.talks.push(newTalk);
    return newTalk;
  }
}