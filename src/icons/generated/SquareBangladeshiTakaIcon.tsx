import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareBangladeshiTakaIconLight as SquareBangladeshiTakaIconLightClassic, SquareBangladeshiTakaIconRegular as SquareBangladeshiTakaIconRegularClassic, SquareBangladeshiTakaIconSolid as SquareBangladeshiTakaIconSolidClassic, SquareBangladeshiTakaIconThin as SquareBangladeshiTakaIconThinClassic } from "../static/classic/s.js";
import { SquareBangladeshiTakaIconDefault as SquareBangladeshiTakaIconDefaultDuotone, SquareBangladeshiTakaIconLight as SquareBangladeshiTakaIconLightDuotone, SquareBangladeshiTakaIconRegular as SquareBangladeshiTakaIconRegularDuotone, SquareBangladeshiTakaIconThin as SquareBangladeshiTakaIconThinDuotone } from "../static/duotone/s.js";
import { SquareBangladeshiTakaIconLight as SquareBangladeshiTakaIconLightSharp, SquareBangladeshiTakaIconRegular as SquareBangladeshiTakaIconRegularSharp, SquareBangladeshiTakaIconSolid as SquareBangladeshiTakaIconSolidSharp, SquareBangladeshiTakaIconThin as SquareBangladeshiTakaIconThinSharp } from "../static/sharp/s.js";
import { SquareBangladeshiTakaIconLight as SquareBangladeshiTakaIconLightSharpDuotone, SquareBangladeshiTakaIconRegular as SquareBangladeshiTakaIconRegularSharpDuotone, SquareBangladeshiTakaIconSolid as SquareBangladeshiTakaIconSolidSharpDuotone, SquareBangladeshiTakaIconThin as SquareBangladeshiTakaIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareBangladeshiTakaIconLightClassic,
    "regular": SquareBangladeshiTakaIconRegularClassic,
    "solid": SquareBangladeshiTakaIconSolidClassic,
    "thin": SquareBangladeshiTakaIconThinClassic,
  },
  "duotone": {
    "default": SquareBangladeshiTakaIconDefaultDuotone,
    "light": SquareBangladeshiTakaIconLightDuotone,
    "regular": SquareBangladeshiTakaIconRegularDuotone,
    "thin": SquareBangladeshiTakaIconThinDuotone,
  },
  "sharp": {
    "light": SquareBangladeshiTakaIconLightSharp,
    "regular": SquareBangladeshiTakaIconRegularSharp,
    "solid": SquareBangladeshiTakaIconSolidSharp,
    "thin": SquareBangladeshiTakaIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareBangladeshiTakaIconLightSharpDuotone,
    "regular": SquareBangladeshiTakaIconRegularSharpDuotone,
    "solid": SquareBangladeshiTakaIconSolidSharpDuotone,
    "thin": SquareBangladeshiTakaIconThinSharpDuotone,
  },
};

export const SquareBangladeshiTakaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
