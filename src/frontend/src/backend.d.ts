import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ConsultationRequest {
    name: string;
    email: string;
    company: string;
    message: string;
    timestamp: bigint;
}
export interface Testimonial {
    role: string;
    quote: string;
    author: string;
    company: string;
}
export interface backendInterface {
    addTestimonial(author: string, role: string, company: string, quote: string): Promise<boolean>;
    listConsultations(): Promise<Array<ConsultationRequest>>;
    listTestimonials(): Promise<Array<Testimonial>>;
    submitConsultation(name: string, email: string, company: string, message: string): Promise<boolean>;
}
