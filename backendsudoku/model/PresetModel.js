import mongoose from "mongoose";

import presetSchemas from '../schemas/PresetSchemas.js';

let Preset = mongoose.model("Preset",presetSchemas);

export default Preset;