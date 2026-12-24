import { NestInterceptor, ExecutionContext, CallHandler, UseInterceptors } from '@nestjs/common';
import { Observable, map } from 'rxjs';
import { plainToInstance, ClassConstructor } from 'class-transformer';

export function Serialize(dto: ClassConstructor<object>) {
    return UseInterceptors(new SerializeInterceptor(dto));
}
class SerializeInterceptor implements NestInterceptor {
    constructor(private dto: ClassConstructor<object>) { }

    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        return next.handle().pipe(
            map((data: object) => {
                return plainToInstance(this.dto, data, {
                    excludeExtraneousValues: true
                })
            })
        );
    }
}