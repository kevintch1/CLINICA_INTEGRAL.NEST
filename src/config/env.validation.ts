
import Joi from 'joi';

export type NodeEnv = 'development';

export interface EnvVars {
    NODE_ENV: NodeEnv;
    DATABASE_URL: string;
    JWT_SECRET: string;
    PORT: number;
    OBSERVE_APP_KEY: string;
    OBSERVE_APP_SECRET: string;
}

export const envValidationSchema = Joi.object<EnvVars, true>({
    NODE_ENV: Joi.string()
        .valid('development')
        .default('development'),

    DATABASE_URL: Joi.string()
        .required(),

    JWT_SECRET: Joi.string()
        .required(),

    PORT: Joi.number()
        .port()
        .default(3000),

    OBSERVE_APP_KEY: Joi.string()
        .default('YOUR_APP_KEY'),

    OBSERVE_APP_SECRET: Joi.string()
        .default('YOUR_APP_SECRET'),
});

export const envValidationOptions = {
    allowUnknown: true,
    abortEarly: false,
};
