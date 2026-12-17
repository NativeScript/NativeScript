declare module "ns:native/ios/libunwind" {
import type * as interop from "ns:interop";

export const UNW_AARCH64_FP: number;

export const UNW_AARCH64_LR: number;

export const UNW_AARCH64_PC: number;

export const UNW_AARCH64_RA_SIGN_STATE: number;

export const UNW_AARCH64_SP: number;

export const UNW_AARCH64_V0: number;

export const UNW_AARCH64_V1: number;

export const UNW_AARCH64_V10: number;

export const UNW_AARCH64_V11: number;

export const UNW_AARCH64_V12: number;

export const UNW_AARCH64_V13: number;

export const UNW_AARCH64_V14: number;

export const UNW_AARCH64_V15: number;

export const UNW_AARCH64_V16: number;

export const UNW_AARCH64_V17: number;

export const UNW_AARCH64_V18: number;

export const UNW_AARCH64_V19: number;

export const UNW_AARCH64_V2: number;

export const UNW_AARCH64_V20: number;

export const UNW_AARCH64_V21: number;

export const UNW_AARCH64_V22: number;

export const UNW_AARCH64_V23: number;

export const UNW_AARCH64_V24: number;

export const UNW_AARCH64_V25: number;

export const UNW_AARCH64_V26: number;

export const UNW_AARCH64_V27: number;

export const UNW_AARCH64_V28: number;

export const UNW_AARCH64_V29: number;

export const UNW_AARCH64_V3: number;

export const UNW_AARCH64_V30: number;

export const UNW_AARCH64_V31: number;

export const UNW_AARCH64_V4: number;

export const UNW_AARCH64_V5: number;

export const UNW_AARCH64_V6: number;

export const UNW_AARCH64_V7: number;

export const UNW_AARCH64_V8: number;

export const UNW_AARCH64_V9: number;

export const UNW_AARCH64_VG: number;

export const UNW_AARCH64_X0: number;

export const UNW_AARCH64_X1: number;

export const UNW_AARCH64_X10: number;

export const UNW_AARCH64_X11: number;

export const UNW_AARCH64_X12: number;

export const UNW_AARCH64_X13: number;

export const UNW_AARCH64_X14: number;

export const UNW_AARCH64_X15: number;

export const UNW_AARCH64_X16: number;

export const UNW_AARCH64_X17: number;

export const UNW_AARCH64_X18: number;

export const UNW_AARCH64_X19: number;

export const UNW_AARCH64_X2: number;

export const UNW_AARCH64_X20: number;

export const UNW_AARCH64_X21: number;

export const UNW_AARCH64_X22: number;

export const UNW_AARCH64_X23: number;

export const UNW_AARCH64_X24: number;

export const UNW_AARCH64_X25: number;

export const UNW_AARCH64_X26: number;

export const UNW_AARCH64_X27: number;

export const UNW_AARCH64_X28: number;

export const UNW_AARCH64_X29: number;

export const UNW_AARCH64_X3: number;

export const UNW_AARCH64_X30: number;

export const UNW_AARCH64_X31: number;

export const UNW_AARCH64_X4: number;

export const UNW_AARCH64_X5: number;

export const UNW_AARCH64_X6: number;

export const UNW_AARCH64_X7: number;

export const UNW_AARCH64_X8: number;

export const UNW_AARCH64_X9: number;

export const UNW_ARM64_D0: number;

export const UNW_ARM64_D1: number;

export const UNW_ARM64_D10: number;

export const UNW_ARM64_D11: number;

export const UNW_ARM64_D12: number;

export const UNW_ARM64_D13: number;

export const UNW_ARM64_D14: number;

export const UNW_ARM64_D15: number;

export const UNW_ARM64_D16: number;

export const UNW_ARM64_D17: number;

export const UNW_ARM64_D18: number;

export const UNW_ARM64_D19: number;

export const UNW_ARM64_D2: number;

export const UNW_ARM64_D20: number;

export const UNW_ARM64_D21: number;

export const UNW_ARM64_D22: number;

export const UNW_ARM64_D23: number;

export const UNW_ARM64_D24: number;

export const UNW_ARM64_D25: number;

export const UNW_ARM64_D26: number;

export const UNW_ARM64_D27: number;

export const UNW_ARM64_D28: number;

export const UNW_ARM64_D29: number;

export const UNW_ARM64_D3: number;

export const UNW_ARM64_D30: number;

export const UNW_ARM64_D31: number;

export const UNW_ARM64_D4: number;

export const UNW_ARM64_D5: number;

export const UNW_ARM64_D6: number;

export const UNW_ARM64_D7: number;

export const UNW_ARM64_D8: number;

export const UNW_ARM64_D9: number;

export const UNW_ARM64_FP: number;

export const UNW_ARM64_LR: number;

export const UNW_ARM64_PC: number;

export const UNW_ARM64_RA_SIGN_STATE: number;

export const UNW_ARM64_SP: number;

export const UNW_ARM64_X0: number;

export const UNW_ARM64_X1: number;

export const UNW_ARM64_X10: number;

export const UNW_ARM64_X11: number;

export const UNW_ARM64_X12: number;

export const UNW_ARM64_X13: number;

export const UNW_ARM64_X14: number;

export const UNW_ARM64_X15: number;

export const UNW_ARM64_X16: number;

export const UNW_ARM64_X17: number;

export const UNW_ARM64_X18: number;

export const UNW_ARM64_X19: number;

export const UNW_ARM64_X2: number;

export const UNW_ARM64_X20: number;

export const UNW_ARM64_X21: number;

export const UNW_ARM64_X22: number;

export const UNW_ARM64_X23: number;

export const UNW_ARM64_X24: number;

export const UNW_ARM64_X25: number;

export const UNW_ARM64_X26: number;

export const UNW_ARM64_X27: number;

export const UNW_ARM64_X28: number;

export const UNW_ARM64_X29: number;

export const UNW_ARM64_X3: number;

export const UNW_ARM64_X30: number;

export const UNW_ARM64_X31: number;

export const UNW_ARM64_X4: number;

export const UNW_ARM64_X5: number;

export const UNW_ARM64_X6: number;

export const UNW_ARM64_X7: number;

export const UNW_ARM64_X8: number;

export const UNW_ARM64_X9: number;

export const UNW_ARM_D0: number;

export const UNW_ARM_D1: number;

export const UNW_ARM_D10: number;

export const UNW_ARM_D11: number;

export const UNW_ARM_D12: number;

export const UNW_ARM_D13: number;

export const UNW_ARM_D14: number;

export const UNW_ARM_D15: number;

export const UNW_ARM_D16: number;

export const UNW_ARM_D17: number;

export const UNW_ARM_D18: number;

export const UNW_ARM_D19: number;

export const UNW_ARM_D2: number;

export const UNW_ARM_D20: number;

export const UNW_ARM_D21: number;

export const UNW_ARM_D22: number;

export const UNW_ARM_D23: number;

export const UNW_ARM_D24: number;

export const UNW_ARM_D25: number;

export const UNW_ARM_D26: number;

export const UNW_ARM_D27: number;

export const UNW_ARM_D28: number;

export const UNW_ARM_D29: number;

export const UNW_ARM_D3: number;

export const UNW_ARM_D30: number;

export const UNW_ARM_D31: number;

export const UNW_ARM_D4: number;

export const UNW_ARM_D5: number;

export const UNW_ARM_D6: number;

export const UNW_ARM_D7: number;

export const UNW_ARM_D8: number;

export const UNW_ARM_D9: number;

export const UNW_ARM_IP: number;

export const UNW_ARM_LR: number;

export const UNW_ARM_R0: number;

export const UNW_ARM_R1: number;

export const UNW_ARM_R10: number;

export const UNW_ARM_R11: number;

export const UNW_ARM_R12: number;

export const UNW_ARM_R13: number;

export const UNW_ARM_R14: number;

export const UNW_ARM_R15: number;

export const UNW_ARM_R2: number;

export const UNW_ARM_R3: number;

export const UNW_ARM_R4: number;

export const UNW_ARM_R5: number;

export const UNW_ARM_R6: number;

export const UNW_ARM_R7: number;

export const UNW_ARM_R8: number;

export const UNW_ARM_R9: number;

export const UNW_ARM_RA_AUTH_CODE: number;

export const UNW_ARM_S0: number;

export const UNW_ARM_S1: number;

export const UNW_ARM_S10: number;

export const UNW_ARM_S11: number;

export const UNW_ARM_S12: number;

export const UNW_ARM_S13: number;

export const UNW_ARM_S14: number;

export const UNW_ARM_S15: number;

export const UNW_ARM_S16: number;

export const UNW_ARM_S17: number;

export const UNW_ARM_S18: number;

export const UNW_ARM_S19: number;

export const UNW_ARM_S2: number;

export const UNW_ARM_S20: number;

export const UNW_ARM_S21: number;

export const UNW_ARM_S22: number;

export const UNW_ARM_S23: number;

export const UNW_ARM_S24: number;

export const UNW_ARM_S25: number;

export const UNW_ARM_S26: number;

export const UNW_ARM_S27: number;

export const UNW_ARM_S28: number;

export const UNW_ARM_S29: number;

export const UNW_ARM_S3: number;

export const UNW_ARM_S30: number;

export const UNW_ARM_S31: number;

export const UNW_ARM_S4: number;

export const UNW_ARM_S5: number;

export const UNW_ARM_S6: number;

export const UNW_ARM_S7: number;

export const UNW_ARM_S8: number;

export const UNW_ARM_S9: number;

export const UNW_ARM_SP: number;

export const UNW_ARM_WC0: number;

export const UNW_ARM_WC1: number;

export const UNW_ARM_WC2: number;

export const UNW_ARM_WC3: number;

export const UNW_ARM_WR0: number;

export const UNW_ARM_WR1: number;

export const UNW_ARM_WR10: number;

export const UNW_ARM_WR11: number;

export const UNW_ARM_WR12: number;

export const UNW_ARM_WR13: number;

export const UNW_ARM_WR14: number;

export const UNW_ARM_WR15: number;

export const UNW_ARM_WR2: number;

export const UNW_ARM_WR3: number;

export const UNW_ARM_WR4: number;

export const UNW_ARM_WR5: number;

export const UNW_ARM_WR6: number;

export const UNW_ARM_WR7: number;

export const UNW_ARM_WR8: number;

export const UNW_ARM_WR9: number;

export const UNW_EBADFRAME: number;

export const UNW_EBADREG: number;

export const UNW_EBADVERSION: number;

export const UNW_ECROSSRASIGNING: number;

export const UNW_EINVAL: number;

export const UNW_EINVALIDIP: number;

export const UNW_ENOINFO: number;

export const UNW_ENOMEM: number;

export const UNW_EREADONLYREG: number;

export const UNW_ESTOPUNWIND: number;

export const UNW_ESUCCESS: number;

export const UNW_EUNSPEC: number;

export const UNW_HEXAGON_P3_0: number;

export const UNW_HEXAGON_PC: number;

export const UNW_HEXAGON_R0: number;

export const UNW_HEXAGON_R1: number;

export const UNW_HEXAGON_R10: number;

export const UNW_HEXAGON_R11: number;

export const UNW_HEXAGON_R12: number;

export const UNW_HEXAGON_R13: number;

export const UNW_HEXAGON_R14: number;

export const UNW_HEXAGON_R15: number;

export const UNW_HEXAGON_R16: number;

export const UNW_HEXAGON_R17: number;

export const UNW_HEXAGON_R18: number;

export const UNW_HEXAGON_R19: number;

export const UNW_HEXAGON_R2: number;

export const UNW_HEXAGON_R20: number;

export const UNW_HEXAGON_R21: number;

export const UNW_HEXAGON_R22: number;

export const UNW_HEXAGON_R23: number;

export const UNW_HEXAGON_R24: number;

export const UNW_HEXAGON_R25: number;

export const UNW_HEXAGON_R26: number;

export const UNW_HEXAGON_R27: number;

export const UNW_HEXAGON_R28: number;

export const UNW_HEXAGON_R29: number;

export const UNW_HEXAGON_R3: number;

export const UNW_HEXAGON_R30: number;

export const UNW_HEXAGON_R31: number;

export const UNW_HEXAGON_R4: number;

export const UNW_HEXAGON_R5: number;

export const UNW_HEXAGON_R6: number;

export const UNW_HEXAGON_R7: number;

export const UNW_HEXAGON_R8: number;

export const UNW_HEXAGON_R9: number;

export const UNW_LOONGARCH_F0: number;

export const UNW_LOONGARCH_F1: number;

export const UNW_LOONGARCH_F10: number;

export const UNW_LOONGARCH_F11: number;

export const UNW_LOONGARCH_F12: number;

export const UNW_LOONGARCH_F13: number;

export const UNW_LOONGARCH_F14: number;

export const UNW_LOONGARCH_F15: number;

export const UNW_LOONGARCH_F16: number;

export const UNW_LOONGARCH_F17: number;

export const UNW_LOONGARCH_F18: number;

export const UNW_LOONGARCH_F19: number;

export const UNW_LOONGARCH_F2: number;

export const UNW_LOONGARCH_F20: number;

export const UNW_LOONGARCH_F21: number;

export const UNW_LOONGARCH_F22: number;

export const UNW_LOONGARCH_F23: number;

export const UNW_LOONGARCH_F24: number;

export const UNW_LOONGARCH_F25: number;

export const UNW_LOONGARCH_F26: number;

export const UNW_LOONGARCH_F27: number;

export const UNW_LOONGARCH_F28: number;

export const UNW_LOONGARCH_F29: number;

export const UNW_LOONGARCH_F3: number;

export const UNW_LOONGARCH_F30: number;

export const UNW_LOONGARCH_F31: number;

export const UNW_LOONGARCH_F4: number;

export const UNW_LOONGARCH_F5: number;

export const UNW_LOONGARCH_F6: number;

export const UNW_LOONGARCH_F7: number;

export const UNW_LOONGARCH_F8: number;

export const UNW_LOONGARCH_F9: number;

export const UNW_LOONGARCH_R0: number;

export const UNW_LOONGARCH_R1: number;

export const UNW_LOONGARCH_R10: number;

export const UNW_LOONGARCH_R11: number;

export const UNW_LOONGARCH_R12: number;

export const UNW_LOONGARCH_R13: number;

export const UNW_LOONGARCH_R14: number;

export const UNW_LOONGARCH_R15: number;

export const UNW_LOONGARCH_R16: number;

export const UNW_LOONGARCH_R17: number;

export const UNW_LOONGARCH_R18: number;

export const UNW_LOONGARCH_R19: number;

export const UNW_LOONGARCH_R2: number;

export const UNW_LOONGARCH_R20: number;

export const UNW_LOONGARCH_R21: number;

export const UNW_LOONGARCH_R22: number;

export const UNW_LOONGARCH_R23: number;

export const UNW_LOONGARCH_R24: number;

export const UNW_LOONGARCH_R25: number;

export const UNW_LOONGARCH_R26: number;

export const UNW_LOONGARCH_R27: number;

export const UNW_LOONGARCH_R28: number;

export const UNW_LOONGARCH_R29: number;

export const UNW_LOONGARCH_R3: number;

export const UNW_LOONGARCH_R30: number;

export const UNW_LOONGARCH_R31: number;

export const UNW_LOONGARCH_R4: number;

export const UNW_LOONGARCH_R5: number;

export const UNW_LOONGARCH_R6: number;

export const UNW_LOONGARCH_R7: number;

export const UNW_LOONGARCH_R8: number;

export const UNW_LOONGARCH_R9: number;

export const UNW_MIPS_F0: number;

export const UNW_MIPS_F1: number;

export const UNW_MIPS_F10: number;

export const UNW_MIPS_F11: number;

export const UNW_MIPS_F12: number;

export const UNW_MIPS_F13: number;

export const UNW_MIPS_F14: number;

export const UNW_MIPS_F15: number;

export const UNW_MIPS_F16: number;

export const UNW_MIPS_F17: number;

export const UNW_MIPS_F18: number;

export const UNW_MIPS_F19: number;

export const UNW_MIPS_F2: number;

export const UNW_MIPS_F20: number;

export const UNW_MIPS_F21: number;

export const UNW_MIPS_F22: number;

export const UNW_MIPS_F23: number;

export const UNW_MIPS_F24: number;

export const UNW_MIPS_F25: number;

export const UNW_MIPS_F26: number;

export const UNW_MIPS_F27: number;

export const UNW_MIPS_F28: number;

export const UNW_MIPS_F29: number;

export const UNW_MIPS_F3: number;

export const UNW_MIPS_F30: number;

export const UNW_MIPS_F31: number;

export const UNW_MIPS_F4: number;

export const UNW_MIPS_F5: number;

export const UNW_MIPS_F6: number;

export const UNW_MIPS_F7: number;

export const UNW_MIPS_F8: number;

export const UNW_MIPS_F9: number;

export const UNW_MIPS_HI: number;

export const UNW_MIPS_LO: number;

export const UNW_MIPS_R0: number;

export const UNW_MIPS_R1: number;

export const UNW_MIPS_R10: number;

export const UNW_MIPS_R11: number;

export const UNW_MIPS_R12: number;

export const UNW_MIPS_R13: number;

export const UNW_MIPS_R14: number;

export const UNW_MIPS_R15: number;

export const UNW_MIPS_R16: number;

export const UNW_MIPS_R17: number;

export const UNW_MIPS_R18: number;

export const UNW_MIPS_R19: number;

export const UNW_MIPS_R2: number;

export const UNW_MIPS_R20: number;

export const UNW_MIPS_R21: number;

export const UNW_MIPS_R22: number;

export const UNW_MIPS_R23: number;

export const UNW_MIPS_R24: number;

export const UNW_MIPS_R25: number;

export const UNW_MIPS_R26: number;

export const UNW_MIPS_R27: number;

export const UNW_MIPS_R28: number;

export const UNW_MIPS_R29: number;

export const UNW_MIPS_R3: number;

export const UNW_MIPS_R30: number;

export const UNW_MIPS_R31: number;

export const UNW_MIPS_R4: number;

export const UNW_MIPS_R5: number;

export const UNW_MIPS_R6: number;

export const UNW_MIPS_R7: number;

export const UNW_MIPS_R8: number;

export const UNW_MIPS_R9: number;

export const UNW_OR1K_EPCR: number;

export const UNW_OR1K_R0: number;

export const UNW_OR1K_R1: number;

export const UNW_OR1K_R10: number;

export const UNW_OR1K_R11: number;

export const UNW_OR1K_R12: number;

export const UNW_OR1K_R13: number;

export const UNW_OR1K_R14: number;

export const UNW_OR1K_R15: number;

export const UNW_OR1K_R16: number;

export const UNW_OR1K_R17: number;

export const UNW_OR1K_R18: number;

export const UNW_OR1K_R19: number;

export const UNW_OR1K_R2: number;

export const UNW_OR1K_R20: number;

export const UNW_OR1K_R21: number;

export const UNW_OR1K_R22: number;

export const UNW_OR1K_R23: number;

export const UNW_OR1K_R24: number;

export const UNW_OR1K_R25: number;

export const UNW_OR1K_R26: number;

export const UNW_OR1K_R27: number;

export const UNW_OR1K_R28: number;

export const UNW_OR1K_R29: number;

export const UNW_OR1K_R3: number;

export const UNW_OR1K_R30: number;

export const UNW_OR1K_R31: number;

export const UNW_OR1K_R4: number;

export const UNW_OR1K_R5: number;

export const UNW_OR1K_R6: number;

export const UNW_OR1K_R7: number;

export const UNW_OR1K_R8: number;

export const UNW_OR1K_R9: number;

export const UNW_PPC64_CR0: number;

export const UNW_PPC64_CR1: number;

export const UNW_PPC64_CR2: number;

export const UNW_PPC64_CR3: number;

export const UNW_PPC64_CR4: number;

export const UNW_PPC64_CR5: number;

export const UNW_PPC64_CR6: number;

export const UNW_PPC64_CR7: number;

export const UNW_PPC64_CTR: number;

export const UNW_PPC64_F0: number;

export const UNW_PPC64_F1: number;

export const UNW_PPC64_F10: number;

export const UNW_PPC64_F11: number;

export const UNW_PPC64_F12: number;

export const UNW_PPC64_F13: number;

export const UNW_PPC64_F14: number;

export const UNW_PPC64_F15: number;

export const UNW_PPC64_F16: number;

export const UNW_PPC64_F17: number;

export const UNW_PPC64_F18: number;

export const UNW_PPC64_F19: number;

export const UNW_PPC64_F2: number;

export const UNW_PPC64_F20: number;

export const UNW_PPC64_F21: number;

export const UNW_PPC64_F22: number;

export const UNW_PPC64_F23: number;

export const UNW_PPC64_F24: number;

export const UNW_PPC64_F25: number;

export const UNW_PPC64_F26: number;

export const UNW_PPC64_F27: number;

export const UNW_PPC64_F28: number;

export const UNW_PPC64_F29: number;

export const UNW_PPC64_F3: number;

export const UNW_PPC64_F30: number;

export const UNW_PPC64_F31: number;

export const UNW_PPC64_F4: number;

export const UNW_PPC64_F5: number;

export const UNW_PPC64_F6: number;

export const UNW_PPC64_F7: number;

export const UNW_PPC64_F8: number;

export const UNW_PPC64_F9: number;

export const UNW_PPC64_LR: number;

export const UNW_PPC64_R0: number;

export const UNW_PPC64_R1: number;

export const UNW_PPC64_R10: number;

export const UNW_PPC64_R11: number;

export const UNW_PPC64_R12: number;

export const UNW_PPC64_R13: number;

export const UNW_PPC64_R14: number;

export const UNW_PPC64_R15: number;

export const UNW_PPC64_R16: number;

export const UNW_PPC64_R17: number;

export const UNW_PPC64_R18: number;

export const UNW_PPC64_R19: number;

export const UNW_PPC64_R2: number;

export const UNW_PPC64_R20: number;

export const UNW_PPC64_R21: number;

export const UNW_PPC64_R22: number;

export const UNW_PPC64_R23: number;

export const UNW_PPC64_R24: number;

export const UNW_PPC64_R25: number;

export const UNW_PPC64_R26: number;

export const UNW_PPC64_R27: number;

export const UNW_PPC64_R28: number;

export const UNW_PPC64_R29: number;

export const UNW_PPC64_R3: number;

export const UNW_PPC64_R30: number;

export const UNW_PPC64_R31: number;

export const UNW_PPC64_R4: number;

export const UNW_PPC64_R5: number;

export const UNW_PPC64_R6: number;

export const UNW_PPC64_R7: number;

export const UNW_PPC64_R8: number;

export const UNW_PPC64_R9: number;

export const UNW_PPC64_TEXASR: number;

export const UNW_PPC64_TFHAR: number;

export const UNW_PPC64_TFIAR: number;

export const UNW_PPC64_V0: number;

export const UNW_PPC64_V1: number;

export const UNW_PPC64_V10: number;

export const UNW_PPC64_V11: number;

export const UNW_PPC64_V12: number;

export const UNW_PPC64_V13: number;

export const UNW_PPC64_V14: number;

export const UNW_PPC64_V15: number;

export const UNW_PPC64_V16: number;

export const UNW_PPC64_V17: number;

export const UNW_PPC64_V18: number;

export const UNW_PPC64_V19: number;

export const UNW_PPC64_V2: number;

export const UNW_PPC64_V20: number;

export const UNW_PPC64_V21: number;

export const UNW_PPC64_V22: number;

export const UNW_PPC64_V23: number;

export const UNW_PPC64_V24: number;

export const UNW_PPC64_V25: number;

export const UNW_PPC64_V26: number;

export const UNW_PPC64_V27: number;

export const UNW_PPC64_V28: number;

export const UNW_PPC64_V29: number;

export const UNW_PPC64_V3: number;

export const UNW_PPC64_V30: number;

export const UNW_PPC64_V31: number;

export const UNW_PPC64_V4: number;

export const UNW_PPC64_V5: number;

export const UNW_PPC64_V6: number;

export const UNW_PPC64_V7: number;

export const UNW_PPC64_V8: number;

export const UNW_PPC64_V9: number;

export const UNW_PPC64_VRSAVE: number;

export const UNW_PPC64_VS0: number;

export const UNW_PPC64_VS1: number;

export const UNW_PPC64_VS10: number;

export const UNW_PPC64_VS11: number;

export const UNW_PPC64_VS12: number;

export const UNW_PPC64_VS13: number;

export const UNW_PPC64_VS14: number;

export const UNW_PPC64_VS15: number;

export const UNW_PPC64_VS16: number;

export const UNW_PPC64_VS17: number;

export const UNW_PPC64_VS18: number;

export const UNW_PPC64_VS19: number;

export const UNW_PPC64_VS2: number;

export const UNW_PPC64_VS20: number;

export const UNW_PPC64_VS21: number;

export const UNW_PPC64_VS22: number;

export const UNW_PPC64_VS23: number;

export const UNW_PPC64_VS24: number;

export const UNW_PPC64_VS25: number;

export const UNW_PPC64_VS26: number;

export const UNW_PPC64_VS27: number;

export const UNW_PPC64_VS28: number;

export const UNW_PPC64_VS29: number;

export const UNW_PPC64_VS3: number;

export const UNW_PPC64_VS30: number;

export const UNW_PPC64_VS31: number;

export const UNW_PPC64_VS32: number;

export const UNW_PPC64_VS33: number;

export const UNW_PPC64_VS34: number;

export const UNW_PPC64_VS35: number;

export const UNW_PPC64_VS36: number;

export const UNW_PPC64_VS37: number;

export const UNW_PPC64_VS38: number;

export const UNW_PPC64_VS39: number;

export const UNW_PPC64_VS4: number;

export const UNW_PPC64_VS40: number;

export const UNW_PPC64_VS41: number;

export const UNW_PPC64_VS42: number;

export const UNW_PPC64_VS43: number;

export const UNW_PPC64_VS44: number;

export const UNW_PPC64_VS45: number;

export const UNW_PPC64_VS46: number;

export const UNW_PPC64_VS47: number;

export const UNW_PPC64_VS48: number;

export const UNW_PPC64_VS49: number;

export const UNW_PPC64_VS5: number;

export const UNW_PPC64_VS50: number;

export const UNW_PPC64_VS51: number;

export const UNW_PPC64_VS52: number;

export const UNW_PPC64_VS53: number;

export const UNW_PPC64_VS54: number;

export const UNW_PPC64_VS55: number;

export const UNW_PPC64_VS56: number;

export const UNW_PPC64_VS57: number;

export const UNW_PPC64_VS58: number;

export const UNW_PPC64_VS59: number;

export const UNW_PPC64_VS6: number;

export const UNW_PPC64_VS60: number;

export const UNW_PPC64_VS61: number;

export const UNW_PPC64_VS62: number;

export const UNW_PPC64_VS63: number;

export const UNW_PPC64_VS7: number;

export const UNW_PPC64_VS8: number;

export const UNW_PPC64_VS9: number;

export const UNW_PPC64_VSCR: number;

export const UNW_PPC64_XER: number;

export const UNW_PPC_AP: number;

export const UNW_PPC_CR0: number;

export const UNW_PPC_CR1: number;

export const UNW_PPC_CR2: number;

export const UNW_PPC_CR3: number;

export const UNW_PPC_CR4: number;

export const UNW_PPC_CR5: number;

export const UNW_PPC_CR6: number;

export const UNW_PPC_CR7: number;

export const UNW_PPC_CTR: number;

export const UNW_PPC_F0: number;

export const UNW_PPC_F1: number;

export const UNW_PPC_F10: number;

export const UNW_PPC_F11: number;

export const UNW_PPC_F12: number;

export const UNW_PPC_F13: number;

export const UNW_PPC_F14: number;

export const UNW_PPC_F15: number;

export const UNW_PPC_F16: number;

export const UNW_PPC_F17: number;

export const UNW_PPC_F18: number;

export const UNW_PPC_F19: number;

export const UNW_PPC_F2: number;

export const UNW_PPC_F20: number;

export const UNW_PPC_F21: number;

export const UNW_PPC_F22: number;

export const UNW_PPC_F23: number;

export const UNW_PPC_F24: number;

export const UNW_PPC_F25: number;

export const UNW_PPC_F26: number;

export const UNW_PPC_F27: number;

export const UNW_PPC_F28: number;

export const UNW_PPC_F29: number;

export const UNW_PPC_F3: number;

export const UNW_PPC_F30: number;

export const UNW_PPC_F31: number;

export const UNW_PPC_F4: number;

export const UNW_PPC_F5: number;

export const UNW_PPC_F6: number;

export const UNW_PPC_F7: number;

export const UNW_PPC_F8: number;

export const UNW_PPC_F9: number;

export const UNW_PPC_LR: number;

export const UNW_PPC_MQ: number;

export const UNW_PPC_R0: number;

export const UNW_PPC_R1: number;

export const UNW_PPC_R10: number;

export const UNW_PPC_R11: number;

export const UNW_PPC_R12: number;

export const UNW_PPC_R13: number;

export const UNW_PPC_R14: number;

export const UNW_PPC_R15: number;

export const UNW_PPC_R16: number;

export const UNW_PPC_R17: number;

export const UNW_PPC_R18: number;

export const UNW_PPC_R19: number;

export const UNW_PPC_R2: number;

export const UNW_PPC_R20: number;

export const UNW_PPC_R21: number;

export const UNW_PPC_R22: number;

export const UNW_PPC_R23: number;

export const UNW_PPC_R24: number;

export const UNW_PPC_R25: number;

export const UNW_PPC_R26: number;

export const UNW_PPC_R27: number;

export const UNW_PPC_R28: number;

export const UNW_PPC_R29: number;

export const UNW_PPC_R3: number;

export const UNW_PPC_R30: number;

export const UNW_PPC_R31: number;

export const UNW_PPC_R4: number;

export const UNW_PPC_R5: number;

export const UNW_PPC_R6: number;

export const UNW_PPC_R7: number;

export const UNW_PPC_R8: number;

export const UNW_PPC_R9: number;

export const UNW_PPC_SPEFSCR: number;

export const UNW_PPC_SPE_ACC: number;

export const UNW_PPC_V0: number;

export const UNW_PPC_V1: number;

export const UNW_PPC_V10: number;

export const UNW_PPC_V11: number;

export const UNW_PPC_V12: number;

export const UNW_PPC_V13: number;

export const UNW_PPC_V14: number;

export const UNW_PPC_V15: number;

export const UNW_PPC_V16: number;

export const UNW_PPC_V17: number;

export const UNW_PPC_V18: number;

export const UNW_PPC_V19: number;

export const UNW_PPC_V2: number;

export const UNW_PPC_V20: number;

export const UNW_PPC_V21: number;

export const UNW_PPC_V22: number;

export const UNW_PPC_V23: number;

export const UNW_PPC_V24: number;

export const UNW_PPC_V25: number;

export const UNW_PPC_V26: number;

export const UNW_PPC_V27: number;

export const UNW_PPC_V28: number;

export const UNW_PPC_V29: number;

export const UNW_PPC_V3: number;

export const UNW_PPC_V30: number;

export const UNW_PPC_V31: number;

export const UNW_PPC_V4: number;

export const UNW_PPC_V5: number;

export const UNW_PPC_V6: number;

export const UNW_PPC_V7: number;

export const UNW_PPC_V8: number;

export const UNW_PPC_V9: number;

export const UNW_PPC_VRSAVE: number;

export const UNW_PPC_VSCR: number;

export const UNW_PPC_XER: number;

export const UNW_REG_IP: number;

export const UNW_REG_SP: number;

export const UNW_RISCV_F0: number;

export const UNW_RISCV_F1: number;

export const UNW_RISCV_F10: number;

export const UNW_RISCV_F11: number;

export const UNW_RISCV_F12: number;

export const UNW_RISCV_F13: number;

export const UNW_RISCV_F14: number;

export const UNW_RISCV_F15: number;

export const UNW_RISCV_F16: number;

export const UNW_RISCV_F17: number;

export const UNW_RISCV_F18: number;

export const UNW_RISCV_F19: number;

export const UNW_RISCV_F2: number;

export const UNW_RISCV_F20: number;

export const UNW_RISCV_F21: number;

export const UNW_RISCV_F22: number;

export const UNW_RISCV_F23: number;

export const UNW_RISCV_F24: number;

export const UNW_RISCV_F25: number;

export const UNW_RISCV_F26: number;

export const UNW_RISCV_F27: number;

export const UNW_RISCV_F28: number;

export const UNW_RISCV_F29: number;

export const UNW_RISCV_F3: number;

export const UNW_RISCV_F30: number;

export const UNW_RISCV_F31: number;

export const UNW_RISCV_F4: number;

export const UNW_RISCV_F5: number;

export const UNW_RISCV_F6: number;

export const UNW_RISCV_F7: number;

export const UNW_RISCV_F8: number;

export const UNW_RISCV_F9: number;

export const UNW_RISCV_VLENB: number;

export const UNW_RISCV_X0: number;

export const UNW_RISCV_X1: number;

export const UNW_RISCV_X10: number;

export const UNW_RISCV_X11: number;

export const UNW_RISCV_X12: number;

export const UNW_RISCV_X13: number;

export const UNW_RISCV_X14: number;

export const UNW_RISCV_X15: number;

export const UNW_RISCV_X16: number;

export const UNW_RISCV_X17: number;

export const UNW_RISCV_X18: number;

export const UNW_RISCV_X19: number;

export const UNW_RISCV_X2: number;

export const UNW_RISCV_X20: number;

export const UNW_RISCV_X21: number;

export const UNW_RISCV_X22: number;

export const UNW_RISCV_X23: number;

export const UNW_RISCV_X24: number;

export const UNW_RISCV_X25: number;

export const UNW_RISCV_X26: number;

export const UNW_RISCV_X27: number;

export const UNW_RISCV_X28: number;

export const UNW_RISCV_X29: number;

export const UNW_RISCV_X3: number;

export const UNW_RISCV_X30: number;

export const UNW_RISCV_X31: number;

export const UNW_RISCV_X4: number;

export const UNW_RISCV_X5: number;

export const UNW_RISCV_X6: number;

export const UNW_RISCV_X7: number;

export const UNW_RISCV_X8: number;

export const UNW_RISCV_X9: number;

export const UNW_S390X_F0: number;

export const UNW_S390X_F1: number;

export const UNW_S390X_F10: number;

export const UNW_S390X_F11: number;

export const UNW_S390X_F12: number;

export const UNW_S390X_F13: number;

export const UNW_S390X_F14: number;

export const UNW_S390X_F15: number;

export const UNW_S390X_F2: number;

export const UNW_S390X_F3: number;

export const UNW_S390X_F4: number;

export const UNW_S390X_F5: number;

export const UNW_S390X_F6: number;

export const UNW_S390X_F7: number;

export const UNW_S390X_F8: number;

export const UNW_S390X_F9: number;

export const UNW_S390X_PSWA: number;

export const UNW_S390X_PSWM: number;

export const UNW_S390X_R0: number;

export const UNW_S390X_R1: number;

export const UNW_S390X_R10: number;

export const UNW_S390X_R11: number;

export const UNW_S390X_R12: number;

export const UNW_S390X_R13: number;

export const UNW_S390X_R14: number;

export const UNW_S390X_R15: number;

export const UNW_S390X_R2: number;

export const UNW_S390X_R3: number;

export const UNW_S390X_R4: number;

export const UNW_S390X_R5: number;

export const UNW_S390X_R6: number;

export const UNW_S390X_R7: number;

export const UNW_S390X_R8: number;

export const UNW_S390X_R9: number;

export const UNW_SPARC_G0: number;

export const UNW_SPARC_G1: number;

export const UNW_SPARC_G2: number;

export const UNW_SPARC_G3: number;

export const UNW_SPARC_G4: number;

export const UNW_SPARC_G5: number;

export const UNW_SPARC_G6: number;

export const UNW_SPARC_G7: number;

export const UNW_SPARC_I0: number;

export const UNW_SPARC_I1: number;

export const UNW_SPARC_I2: number;

export const UNW_SPARC_I3: number;

export const UNW_SPARC_I4: number;

export const UNW_SPARC_I5: number;

export const UNW_SPARC_I6: number;

export const UNW_SPARC_I7: number;

export const UNW_SPARC_L0: number;

export const UNW_SPARC_L1: number;

export const UNW_SPARC_L2: number;

export const UNW_SPARC_L3: number;

export const UNW_SPARC_L4: number;

export const UNW_SPARC_L5: number;

export const UNW_SPARC_L6: number;

export const UNW_SPARC_L7: number;

export const UNW_SPARC_O0: number;

export const UNW_SPARC_O1: number;

export const UNW_SPARC_O2: number;

export const UNW_SPARC_O3: number;

export const UNW_SPARC_O4: number;

export const UNW_SPARC_O5: number;

export const UNW_SPARC_O6: number;

export const UNW_SPARC_O7: number;

export const UNW_VE_S0: number;

export const UNW_VE_S1: number;

export const UNW_VE_S10: number;

export const UNW_VE_S11: number;

export const UNW_VE_S12: number;

export const UNW_VE_S13: number;

export const UNW_VE_S14: number;

export const UNW_VE_S15: number;

export const UNW_VE_S16: number;

export const UNW_VE_S17: number;

export const UNW_VE_S18: number;

export const UNW_VE_S19: number;

export const UNW_VE_S2: number;

export const UNW_VE_S20: number;

export const UNW_VE_S21: number;

export const UNW_VE_S22: number;

export const UNW_VE_S23: number;

export const UNW_VE_S24: number;

export const UNW_VE_S25: number;

export const UNW_VE_S26: number;

export const UNW_VE_S27: number;

export const UNW_VE_S28: number;

export const UNW_VE_S29: number;

export const UNW_VE_S3: number;

export const UNW_VE_S30: number;

export const UNW_VE_S31: number;

export const UNW_VE_S32: number;

export const UNW_VE_S33: number;

export const UNW_VE_S34: number;

export const UNW_VE_S35: number;

export const UNW_VE_S36: number;

export const UNW_VE_S37: number;

export const UNW_VE_S38: number;

export const UNW_VE_S39: number;

export const UNW_VE_S4: number;

export const UNW_VE_S40: number;

export const UNW_VE_S41: number;

export const UNW_VE_S42: number;

export const UNW_VE_S43: number;

export const UNW_VE_S44: number;

export const UNW_VE_S45: number;

export const UNW_VE_S46: number;

export const UNW_VE_S47: number;

export const UNW_VE_S48: number;

export const UNW_VE_S49: number;

export const UNW_VE_S5: number;

export const UNW_VE_S50: number;

export const UNW_VE_S51: number;

export const UNW_VE_S52: number;

export const UNW_VE_S53: number;

export const UNW_VE_S54: number;

export const UNW_VE_S55: number;

export const UNW_VE_S56: number;

export const UNW_VE_S57: number;

export const UNW_VE_S58: number;

export const UNW_VE_S59: number;

export const UNW_VE_S6: number;

export const UNW_VE_S60: number;

export const UNW_VE_S61: number;

export const UNW_VE_S62: number;

export const UNW_VE_S63: number;

export const UNW_VE_S7: number;

export const UNW_VE_S8: number;

export const UNW_VE_S9: number;

export const UNW_VE_V0: number;

export const UNW_VE_V1: number;

export const UNW_VE_V10: number;

export const UNW_VE_V11: number;

export const UNW_VE_V12: number;

export const UNW_VE_V13: number;

export const UNW_VE_V14: number;

export const UNW_VE_V15: number;

export const UNW_VE_V16: number;

export const UNW_VE_V17: number;

export const UNW_VE_V18: number;

export const UNW_VE_V19: number;

export const UNW_VE_V2: number;

export const UNW_VE_V20: number;

export const UNW_VE_V21: number;

export const UNW_VE_V22: number;

export const UNW_VE_V23: number;

export const UNW_VE_V24: number;

export const UNW_VE_V25: number;

export const UNW_VE_V26: number;

export const UNW_VE_V27: number;

export const UNW_VE_V28: number;

export const UNW_VE_V29: number;

export const UNW_VE_V3: number;

export const UNW_VE_V30: number;

export const UNW_VE_V31: number;

export const UNW_VE_V32: number;

export const UNW_VE_V33: number;

export const UNW_VE_V34: number;

export const UNW_VE_V35: number;

export const UNW_VE_V36: number;

export const UNW_VE_V37: number;

export const UNW_VE_V38: number;

export const UNW_VE_V39: number;

export const UNW_VE_V4: number;

export const UNW_VE_V40: number;

export const UNW_VE_V41: number;

export const UNW_VE_V42: number;

export const UNW_VE_V43: number;

export const UNW_VE_V44: number;

export const UNW_VE_V45: number;

export const UNW_VE_V46: number;

export const UNW_VE_V47: number;

export const UNW_VE_V48: number;

export const UNW_VE_V49: number;

export const UNW_VE_V5: number;

export const UNW_VE_V50: number;

export const UNW_VE_V51: number;

export const UNW_VE_V52: number;

export const UNW_VE_V53: number;

export const UNW_VE_V54: number;

export const UNW_VE_V55: number;

export const UNW_VE_V56: number;

export const UNW_VE_V57: number;

export const UNW_VE_V58: number;

export const UNW_VE_V59: number;

export const UNW_VE_V6: number;

export const UNW_VE_V60: number;

export const UNW_VE_V61: number;

export const UNW_VE_V62: number;

export const UNW_VE_V63: number;

export const UNW_VE_V7: number;

export const UNW_VE_V8: number;

export const UNW_VE_V9: number;

export const UNW_VE_VIXR: number;

export const UNW_VE_VL: number;

export const UNW_VE_VM0: number;

export const UNW_VE_VM1: number;

export const UNW_VE_VM10: number;

export const UNW_VE_VM11: number;

export const UNW_VE_VM12: number;

export const UNW_VE_VM13: number;

export const UNW_VE_VM14: number;

export const UNW_VE_VM15: number;

export const UNW_VE_VM2: number;

export const UNW_VE_VM3: number;

export const UNW_VE_VM4: number;

export const UNW_VE_VM5: number;

export const UNW_VE_VM6: number;

export const UNW_VE_VM7: number;

export const UNW_VE_VM8: number;

export const UNW_VE_VM9: number;

export const UNW_X86_64_R10: number;

export const UNW_X86_64_R11: number;

export const UNW_X86_64_R12: number;

export const UNW_X86_64_R13: number;

export const UNW_X86_64_R14: number;

export const UNW_X86_64_R15: number;

export const UNW_X86_64_R8: number;

export const UNW_X86_64_R9: number;

export const UNW_X86_64_RAX: number;

export const UNW_X86_64_RBP: number;

export const UNW_X86_64_RBX: number;

export const UNW_X86_64_RCX: number;

export const UNW_X86_64_RDI: number;

export const UNW_X86_64_RDX: number;

export const UNW_X86_64_RIP: number;

export const UNW_X86_64_RSI: number;

export const UNW_X86_64_RSP: number;

export const UNW_X86_64_XMM0: number;

export const UNW_X86_64_XMM1: number;

export const UNW_X86_64_XMM10: number;

export const UNW_X86_64_XMM11: number;

export const UNW_X86_64_XMM12: number;

export const UNW_X86_64_XMM13: number;

export const UNW_X86_64_XMM14: number;

export const UNW_X86_64_XMM15: number;

export const UNW_X86_64_XMM2: number;

export const UNW_X86_64_XMM3: number;

export const UNW_X86_64_XMM4: number;

export const UNW_X86_64_XMM5: number;

export const UNW_X86_64_XMM6: number;

export const UNW_X86_64_XMM7: number;

export const UNW_X86_64_XMM8: number;

export const UNW_X86_64_XMM9: number;

export const UNW_X86_EAX: number;

export const UNW_X86_EBP: number;

export const UNW_X86_EBX: number;

export const UNW_X86_ECX: number;

export const UNW_X86_EDI: number;

export const UNW_X86_EDX: number;

export const UNW_X86_ESI: number;

export const UNW_X86_ESP: number;

export interface unw_context_t {
	data: interop.Reference<number>;
}
export var unw_context_t: interop.StructType<unw_context_t>;

export interface unw_cursor_t {
	data: interop.Reference<number>;
}
export var unw_cursor_t: interop.StructType<unw_cursor_t>;

/**
 * @since 5.0
 */
export function unw_get_fpreg(p1: interop.Pointer | interop.Reference<unw_cursor_t> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function unw_get_proc_info(p1: interop.Pointer | interop.Reference<unw_cursor_t> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<unw_proc_info_t> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function unw_get_proc_name(p1: interop.Pointer | interop.Reference<unw_cursor_t> | ArrayBufferLike | ArrayBufferView | null, p2: string | interop.Pointer | interop.Reference<any> | ArrayBufferLike | ArrayBufferView | null, p3: number, p4: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function unw_get_reg(p1: interop.Pointer | interop.Reference<unw_cursor_t> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: interop.Pointer | interop.Reference<number> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function unw_getcontext(p1: interop.Pointer | interop.Reference<unw_context_t> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function unw_init_local(p1: interop.Pointer | interop.Reference<unw_cursor_t> | ArrayBufferLike | ArrayBufferView | null, p2: interop.Pointer | interop.Reference<unw_context_t> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function unw_is_fpreg(p1: interop.Pointer | interop.Reference<unw_cursor_t> | ArrayBufferLike | ArrayBufferView | null, p2: number): number;

/**
 * @since 5.0
 */
export function unw_is_signal_frame(p1: interop.Pointer | interop.Reference<unw_cursor_t> | ArrayBufferLike | ArrayBufferView | null): number;

export var unw_local_addr_space: interop.Pointer | interop.Reference<any> | null;

export interface unw_proc_info_t {
	start_ip: number;
	end_ip: number;
	lsda: number;
	handler: number;
	gp: number;
	flags: number;
	format: number;
	unwind_info_size: number;
	unwind_info: number;
	extra: number;
}
export var unw_proc_info_t: interop.StructType<unw_proc_info_t>;

/**
 * @since 5.0
 */
export function unw_regname(p1: interop.Pointer | interop.Reference<unw_cursor_t> | ArrayBufferLike | ArrayBufferView | null, p2: number): interop.Pointer | interop.Reference<any> | null;

/**
 * @since 5.0
 */
export function unw_resume(p1: interop.Pointer | interop.Reference<unw_cursor_t> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function unw_set_fpreg(p1: interop.Pointer | interop.Reference<unw_cursor_t> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number): number;

/**
 * @since 5.0
 */
export function unw_set_reg(p1: interop.Pointer | interop.Reference<unw_cursor_t> | ArrayBufferLike | ArrayBufferView | null, p2: number, p3: number): number;

/**
 * @since 5.0
 */
export function unw_step(p1: interop.Pointer | interop.Reference<unw_cursor_t> | ArrayBufferLike | ArrayBufferView | null): number;

/**
 * @since 5.0
 */
export function unw_strerror(p1: number): interop.Pointer | interop.Reference<any> | null;
}

declare module "ns:native" {
	interface NativeModules {
		"ns:native/ios/libunwind": typeof import("ns:native/ios/libunwind");
	}
}
