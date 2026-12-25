import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BlockBrickIconLight as BlockBrickIconLightClassic, BlockBrickIconRegular as BlockBrickIconRegularClassic, BlockBrickIconSolid as BlockBrickIconSolidClassic, BlockBrickIconThin as BlockBrickIconThinClassic } from "../static/classic/b.js";
import { BlockBrickIconDefault as BlockBrickIconDefaultDuotone, BlockBrickIconLight as BlockBrickIconLightDuotone, BlockBrickIconRegular as BlockBrickIconRegularDuotone, BlockBrickIconThin as BlockBrickIconThinDuotone } from "../static/duotone/b.js";
import { BlockBrickIconLight as BlockBrickIconLightSharp, BlockBrickIconRegular as BlockBrickIconRegularSharp, BlockBrickIconSolid as BlockBrickIconSolidSharp, BlockBrickIconThin as BlockBrickIconThinSharp } from "../static/sharp/b.js";
import { BlockBrickIconLight as BlockBrickIconLightSharpDuotone, BlockBrickIconRegular as BlockBrickIconRegularSharpDuotone, BlockBrickIconSolid as BlockBrickIconSolidSharpDuotone, BlockBrickIconThin as BlockBrickIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BlockBrickIconSolid as BlockBrickIconSolidVellum } from "../static/vellum/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BlockBrickIconLightClassic,
    "regular": BlockBrickIconRegularClassic,
    "solid": BlockBrickIconSolidClassic,
    "thin": BlockBrickIconThinClassic,
  },
  "duotone": {
    "default": BlockBrickIconDefaultDuotone,
    "light": BlockBrickIconLightDuotone,
    "regular": BlockBrickIconRegularDuotone,
    "thin": BlockBrickIconThinDuotone,
  },
  "sharp": {
    "light": BlockBrickIconLightSharp,
    "regular": BlockBrickIconRegularSharp,
    "solid": BlockBrickIconSolidSharp,
    "thin": BlockBrickIconThinSharp,
  },
  "sharp-duotone": {
    "light": BlockBrickIconLightSharpDuotone,
    "regular": BlockBrickIconRegularSharpDuotone,
    "solid": BlockBrickIconSolidSharpDuotone,
    "thin": BlockBrickIconThinSharpDuotone,
  },
  "vellum": {
    "solid": BlockBrickIconSolidVellum,
  },
};

export const BlockBrickIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
