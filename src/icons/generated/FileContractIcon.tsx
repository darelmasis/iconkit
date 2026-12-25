import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileContractIconLight as FileContractIconLightClassic, FileContractIconRegular as FileContractIconRegularClassic, FileContractIconSolid as FileContractIconSolidClassic, FileContractIconThin as FileContractIconThinClassic } from "../static/classic/f.js";
import { FileContractIconDefault as FileContractIconDefaultDuotone, FileContractIconLight as FileContractIconLightDuotone, FileContractIconRegular as FileContractIconRegularDuotone, FileContractIconThin as FileContractIconThinDuotone } from "../static/duotone/f.js";
import { FileContractIconLight as FileContractIconLightSharp, FileContractIconRegular as FileContractIconRegularSharp, FileContractIconSolid as FileContractIconSolidSharp, FileContractIconThin as FileContractIconThinSharp } from "../static/sharp/f.js";
import { FileContractIconLight as FileContractIconLightSharpDuotone, FileContractIconRegular as FileContractIconRegularSharpDuotone, FileContractIconSolid as FileContractIconSolidSharpDuotone, FileContractIconThin as FileContractIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileContractIconLightClassic,
    "regular": FileContractIconRegularClassic,
    "solid": FileContractIconSolidClassic,
    "thin": FileContractIconThinClassic,
  },
  "duotone": {
    "default": FileContractIconDefaultDuotone,
    "light": FileContractIconLightDuotone,
    "regular": FileContractIconRegularDuotone,
    "thin": FileContractIconThinDuotone,
  },
  "sharp": {
    "light": FileContractIconLightSharp,
    "regular": FileContractIconRegularSharp,
    "solid": FileContractIconSolidSharp,
    "thin": FileContractIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileContractIconLightSharpDuotone,
    "regular": FileContractIconRegularSharpDuotone,
    "solid": FileContractIconSolidSharpDuotone,
    "thin": FileContractIconThinSharpDuotone,
  },
};

export const FileContractIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
