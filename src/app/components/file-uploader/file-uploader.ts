import { CommonModule } from '@angular/common';
import { Component, Input, input } from '@angular/core';
import { BadgeModule } from 'primeng/badge';
import { ButtonModule } from 'primeng/button';
import { PrimeNG } from 'primeng/config';
import { FileUploadModule } from 'primeng/fileupload';

@Component({
    selector: 'app-file-uploader',
    imports: [FileUploadModule, BadgeModule, ButtonModule, CommonModule],
    templateUrl: './file-uploader.html',
    styleUrl: './file-uploader.scss',
})
export class FileUploader {
    // File upload properties
    files: File[] = [];
    maxFileSize: number = 10485760; //10MB
    fileLimit: number = 5;
    totalSize: number = 0;
    totalSizePercent: number = 0;

    onFilesSelected = input<(files: File[]) => void>();

    constructor(private config: PrimeNG) {}

    choose(event, callback) {
        callback();
    }

    onRemoveTemplatingFile(event, file, removeFileCallback, index) {
        removeFileCallback(event, index);
        this.files = this.files.filter((f) => f.name !== file.name);
        this.onFilesSelected()(this.files);
        this.totalSize -= parseInt(this.formatSize(file.size));
        this.totalSizePercent = this.totalSize / 10;
    }

    onClearTemplatingUpload(clear) {
        clear();
        this.totalSize = 0;
        this.totalSizePercent = 0;
    }

    onTemplatedUpload() {
        console.log('Upload event triggered');
    }

    onSelectedFiles(event) {
        this.files = event.currentFiles;
        this.files.forEach((file) => {
            this.totalSize += parseInt(this.formatSize(file.size));
        });
        this.totalSizePercent = this.totalSize / 10;

        this.onFilesSelected()(this.files);
    }

    onClear($event) {
        this.files = [];
        this.onFilesSelected()(this.files);
    }

    uploadEvent(callback) {
        callback();
    }

    formatSize(bytes) {
        const k = 1024;
        const dm = 3;
        const sizes = this.config.translation.fileSizeTypes;
        if (bytes === 0) {
            return `0 ${sizes[0]}`;
        }

        const i = Math.floor(Math.log(bytes) / Math.log(k));
        const formattedSize = parseFloat((bytes / Math.pow(k, i)).toFixed(dm));

        return `${formattedSize} ${sizes[i]}`;
    }
}
