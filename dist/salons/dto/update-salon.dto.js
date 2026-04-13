"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateSalonDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_salon_dto_1 = require("./create-salon.dto");
class UpdateSalonDto extends (0, mapped_types_1.PartialType)(create_salon_dto_1.CreateSalonDto) {
}
exports.UpdateSalonDto = UpdateSalonDto;
//# sourceMappingURL=update-salon.dto.js.map