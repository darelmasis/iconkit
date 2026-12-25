import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TripleChevronsUpIconLight as TripleChevronsUpIconLightClassic, TripleChevronsUpIconRegular as TripleChevronsUpIconRegularClassic, TripleChevronsUpIconSolid as TripleChevronsUpIconSolidClassic, TripleChevronsUpIconThin as TripleChevronsUpIconThinClassic } from "../static/classic/t.js";
import { TripleChevronsUpIconDefault as TripleChevronsUpIconDefaultDuotone, TripleChevronsUpIconLight as TripleChevronsUpIconLightDuotone, TripleChevronsUpIconRegular as TripleChevronsUpIconRegularDuotone, TripleChevronsUpIconThin as TripleChevronsUpIconThinDuotone } from "../static/duotone/t.js";
import { TripleChevronsUpIconLight as TripleChevronsUpIconLightSharp, TripleChevronsUpIconRegular as TripleChevronsUpIconRegularSharp, TripleChevronsUpIconSolid as TripleChevronsUpIconSolidSharp, TripleChevronsUpIconThin as TripleChevronsUpIconThinSharp } from "../static/sharp/t.js";
import { TripleChevronsUpIconLight as TripleChevronsUpIconLightSharpDuotone, TripleChevronsUpIconRegular as TripleChevronsUpIconRegularSharpDuotone, TripleChevronsUpIconSolid as TripleChevronsUpIconSolidSharpDuotone, TripleChevronsUpIconThin as TripleChevronsUpIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TripleChevronsUpIconLightClassic,
    "regular": TripleChevronsUpIconRegularClassic,
    "solid": TripleChevronsUpIconSolidClassic,
    "thin": TripleChevronsUpIconThinClassic,
  },
  "duotone": {
    "default": TripleChevronsUpIconDefaultDuotone,
    "light": TripleChevronsUpIconLightDuotone,
    "regular": TripleChevronsUpIconRegularDuotone,
    "thin": TripleChevronsUpIconThinDuotone,
  },
  "sharp": {
    "light": TripleChevronsUpIconLightSharp,
    "regular": TripleChevronsUpIconRegularSharp,
    "solid": TripleChevronsUpIconSolidSharp,
    "thin": TripleChevronsUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": TripleChevronsUpIconLightSharpDuotone,
    "regular": TripleChevronsUpIconRegularSharpDuotone,
    "solid": TripleChevronsUpIconSolidSharpDuotone,
    "thin": TripleChevronsUpIconThinSharpDuotone,
  },
};

export const TripleChevronsUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
