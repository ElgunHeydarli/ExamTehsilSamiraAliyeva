import { BaseInterface } from "../global";

export interface QuestionExamFiles extends BaseInterface {
    title: string;
    filePath: string;
}

export interface QuestionExam extends BaseInterface {
    title: string;
    subtitle: string;
    files: QuestionExamFiles[];
}