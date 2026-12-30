import {
  ArgumentsHost, Catch,
} from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';

@Catch()
export class DuplicateKeyExceptionFilter extends BaseExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const isDuplicateKey =
      exception?.code === 11000 ||
      exception?.cause?.code === 11000;

    if (isDuplicateKey) {
      const response = host.switchToHttp().getResponse();
      response.status(409).json({
        statusCode: 409,
        message: 'A record with the same unique value already exists',
        error: 'Conflict',
      });
      return;
    }

    super.catch(exception, host);
  }
}
