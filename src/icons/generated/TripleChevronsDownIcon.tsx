import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TripleChevronsDownIconLight as TripleChevronsDownIconLightClassic, TripleChevronsDownIconRegular as TripleChevronsDownIconRegularClassic, TripleChevronsDownIconSolid as TripleChevronsDownIconSolidClassic, TripleChevronsDownIconThin as TripleChevronsDownIconThinClassic } from "../static/classic/t.js";
import { TripleChevronsDownIconDefault as TripleChevronsDownIconDefaultDuotone, TripleChevronsDownIconLight as TripleChevronsDownIconLightDuotone, TripleChevronsDownIconRegular as TripleChevronsDownIconRegularDuotone, TripleChevronsDownIconThin as TripleChevronsDownIconThinDuotone } from "../static/duotone/t.js";
import { TripleChevronsDownIconLight as TripleChevronsDownIconLightSharp, TripleChevronsDownIconRegular as TripleChevronsDownIconRegularSharp, TripleChevronsDownIconSolid as TripleChevronsDownIconSolidSharp, TripleChevronsDownIconThin as TripleChevronsDownIconThinSharp } from "../static/sharp/t.js";
import { TripleChevronsDownIconLight as TripleChevronsDownIconLightSharpDuotone, TripleChevronsDownIconRegular as TripleChevronsDownIconRegularSharpDuotone, TripleChevronsDownIconSolid as TripleChevronsDownIconSolidSharpDuotone, TripleChevronsDownIconThin as TripleChevronsDownIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TripleChevronsDownIconLightClassic,
    "regular": TripleChevronsDownIconRegularClassic,
    "solid": TripleChevronsDownIconSolidClassic,
    "thin": TripleChevronsDownIconThinClassic,
  },
  "duotone": {
    "default": TripleChevronsDownIconDefaultDuotone,
    "light": TripleChevronsDownIconLightDuotone,
    "regular": TripleChevronsDownIconRegularDuotone,
    "thin": TripleChevronsDownIconThinDuotone,
  },
  "sharp": {
    "light": TripleChevronsDownIconLightSharp,
    "regular": TripleChevronsDownIconRegularSharp,
    "solid": TripleChevronsDownIconSolidSharp,
    "thin": TripleChevronsDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": TripleChevronsDownIconLightSharpDuotone,
    "regular": TripleChevronsDownIconRegularSharpDuotone,
    "solid": TripleChevronsDownIconSolidSharpDuotone,
    "thin": TripleChevronsDownIconThinSharpDuotone,
  },
};

export const TripleChevronsDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
