import { Service } from '@angular/core';

@Service()
export class Logging {

    log(message: string) {
        const timeStamp = new Date().toLocaleDateString();
        console.log(`[${timeStamp}]: ${message}`);
    }

}
