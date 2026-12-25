import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TripleChevronsLeftIconLight as TripleChevronsLeftIconLightClassic, TripleChevronsLeftIconRegular as TripleChevronsLeftIconRegularClassic, TripleChevronsLeftIconSolid as TripleChevronsLeftIconSolidClassic, TripleChevronsLeftIconThin as TripleChevronsLeftIconThinClassic } from "../static/classic/t.js";
import { TripleChevronsLeftIconDefault as TripleChevronsLeftIconDefaultDuotone, TripleChevronsLeftIconLight as TripleChevronsLeftIconLightDuotone, TripleChevronsLeftIconRegular as TripleChevronsLeftIconRegularDuotone, TripleChevronsLeftIconThin as TripleChevronsLeftIconThinDuotone } from "../static/duotone/t.js";
import { TripleChevronsLeftIconLight as TripleChevronsLeftIconLightSharp, TripleChevronsLeftIconRegular as TripleChevronsLeftIconRegularSharp, TripleChevronsLeftIconSolid as TripleChevronsLeftIconSolidSharp, TripleChevronsLeftIconThin as TripleChevronsLeftIconThinSharp } from "../static/sharp/t.js";
import { TripleChevronsLeftIconLight as TripleChevronsLeftIconLightSharpDuotone, TripleChevronsLeftIconRegular as TripleChevronsLeftIconRegularSharpDuotone, TripleChevronsLeftIconSolid as TripleChevronsLeftIconSolidSharpDuotone, TripleChevronsLeftIconThin as TripleChevronsLeftIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TripleChevronsLeftIconLightClassic,
    "regular": TripleChevronsLeftIconRegularClassic,
    "solid": TripleChevronsLeftIconSolidClassic,
    "thin": TripleChevronsLeftIconThinClassic,
  },
  "duotone": {
    "default": TripleChevronsLeftIconDefaultDuotone,
    "light": TripleChevronsLeftIconLightDuotone,
    "regular": TripleChevronsLeftIconRegularDuotone,
    "thin": TripleChevronsLeftIconThinDuotone,
  },
  "sharp": {
    "light": TripleChevronsLeftIconLightSharp,
    "regular": TripleChevronsLeftIconRegularSharp,
    "solid": TripleChevronsLeftIconSolidSharp,
    "thin": TripleChevronsLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": TripleChevronsLeftIconLightSharpDuotone,
    "regular": TripleChevronsLeftIconRegularSharpDuotone,
    "solid": TripleChevronsLeftIconSolidSharpDuotone,
    "thin": TripleChevronsLeftIconThinSharpDuotone,
  },
};

export const TripleChevronsLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
