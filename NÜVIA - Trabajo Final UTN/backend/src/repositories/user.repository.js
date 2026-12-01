import User from '../models/User.js';
export const users={byEmail:(email)=>User.findOne({email}).select('+passwordHash +verificationTokenHash'),byId:(id)=>User.findById(id),create:(data)=>User.create(data)};
