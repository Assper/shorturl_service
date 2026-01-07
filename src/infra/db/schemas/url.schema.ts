import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UrlDocument = HydratedDocument<UrlModel>;

@Schema({ timestamps: true, collection: 'urls' })
export class UrlModel {
  @Prop({ type: String, required: true })
  readonly url: string;

  @Prop({ type: String, required: true })
  readonly shortUrl: string;

  @Prop({ type: String, required: true, unique: true })
  readonly tag: string;
}

export const UrlSchema = SchemaFactory.createForClass(UrlModel);
