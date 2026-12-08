export type LeadStatus='New'|'Contacted'|'Waiting for response'|'Interested'|'Recovered'|'Converted'|'Lost';
export type Lead={id:string;user_id:string;name:string;email:string|null;phone:string|null;service:string|null;source:string|null;status:LeadStatus;notes:string|null;created_at:string;last_contact_at:string|null};
