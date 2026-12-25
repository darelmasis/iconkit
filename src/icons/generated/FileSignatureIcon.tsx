import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileSignatureIconLight as FileSignatureIconLightClassic, FileSignatureIconRegular as FileSignatureIconRegularClassic, FileSignatureIconSolid as FileSignatureIconSolidClassic, FileSignatureIconThin as FileSignatureIconThinClassic } from "../static/classic/f.js";
import { FileSignatureIconDefault as FileSignatureIconDefaultDuotone, FileSignatureIconLight as FileSignatureIconLightDuotone, FileSignatureIconRegular as FileSignatureIconRegularDuotone, FileSignatureIconThin as FileSignatureIconThinDuotone } from "../static/duotone/f.js";
import { FileSignatureIconLight as FileSignatureIconLightSharp, FileSignatureIconRegular as FileSignatureIconRegularSharp, FileSignatureIconSolid as FileSignatureIconSolidSharp, FileSignatureIconThin as FileSignatureIconThinSharp } from "../static/sharp/f.js";
import { FileSignatureIconLight as FileSignatureIconLightSharpDuotone, FileSignatureIconRegular as FileSignatureIconRegularSharpDuotone, FileSignatureIconSolid as FileSignatureIconSolidSharpDuotone, FileSignatureIconThin as FileSignatureIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileSignatureIconLightClassic,
    "regular": FileSignatureIconRegularClassic,
    "solid": FileSignatureIconSolidClassic,
    "thin": FileSignatureIconThinClassic,
  },
  "duotone": {
    "default": FileSignatureIconDefaultDuotone,
    "light": FileSignatureIconLightDuotone,
    "regular": FileSignatureIconRegularDuotone,
    "thin": FileSignatureIconThinDuotone,
  },
  "sharp": {
    "light": FileSignatureIconLightSharp,
    "regular": FileSignatureIconRegularSharp,
    "solid": FileSignatureIconSolidSharp,
    "thin": FileSignatureIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileSignatureIconLightSharpDuotone,
    "regular": FileSignatureIconRegularSharpDuotone,
    "solid": FileSignatureIconSolidSharpDuotone,
    "thin": FileSignatureIconThinSharpDuotone,
  },
};

export const FileSignatureIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
