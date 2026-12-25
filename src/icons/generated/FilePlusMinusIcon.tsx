import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FilePlusMinusIconLight as FilePlusMinusIconLightClassic, FilePlusMinusIconRegular as FilePlusMinusIconRegularClassic, FilePlusMinusIconSolid as FilePlusMinusIconSolidClassic, FilePlusMinusIconThin as FilePlusMinusIconThinClassic } from "../static/classic/f.js";
import { FilePlusMinusIconDefault as FilePlusMinusIconDefaultDuotone, FilePlusMinusIconLight as FilePlusMinusIconLightDuotone, FilePlusMinusIconRegular as FilePlusMinusIconRegularDuotone, FilePlusMinusIconThin as FilePlusMinusIconThinDuotone } from "../static/duotone/f.js";
import { FilePlusMinusIconLight as FilePlusMinusIconLightSharp, FilePlusMinusIconRegular as FilePlusMinusIconRegularSharp, FilePlusMinusIconSolid as FilePlusMinusIconSolidSharp, FilePlusMinusIconThin as FilePlusMinusIconThinSharp } from "../static/sharp/f.js";
import { FilePlusMinusIconLight as FilePlusMinusIconLightSharpDuotone, FilePlusMinusIconRegular as FilePlusMinusIconRegularSharpDuotone, FilePlusMinusIconSolid as FilePlusMinusIconSolidSharpDuotone, FilePlusMinusIconThin as FilePlusMinusIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FilePlusMinusIconLightClassic,
    "regular": FilePlusMinusIconRegularClassic,
    "solid": FilePlusMinusIconSolidClassic,
    "thin": FilePlusMinusIconThinClassic,
  },
  "duotone": {
    "default": FilePlusMinusIconDefaultDuotone,
    "light": FilePlusMinusIconLightDuotone,
    "regular": FilePlusMinusIconRegularDuotone,
    "thin": FilePlusMinusIconThinDuotone,
  },
  "sharp": {
    "light": FilePlusMinusIconLightSharp,
    "regular": FilePlusMinusIconRegularSharp,
    "solid": FilePlusMinusIconSolidSharp,
    "thin": FilePlusMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": FilePlusMinusIconLightSharpDuotone,
    "regular": FilePlusMinusIconRegularSharpDuotone,
    "solid": FilePlusMinusIconSolidSharpDuotone,
    "thin": FilePlusMinusIconThinSharpDuotone,
  },
};

export const FilePlusMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
