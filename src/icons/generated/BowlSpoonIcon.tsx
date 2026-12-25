import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BowlSpoonIconLight as BowlSpoonIconLightClassic, BowlSpoonIconRegular as BowlSpoonIconRegularClassic, BowlSpoonIconSolid as BowlSpoonIconSolidClassic, BowlSpoonIconThin as BowlSpoonIconThinClassic } from "../static/classic/b.js";
import { BowlSpoonIconDefault as BowlSpoonIconDefaultDuotone, BowlSpoonIconLight as BowlSpoonIconLightDuotone, BowlSpoonIconRegular as BowlSpoonIconRegularDuotone, BowlSpoonIconThin as BowlSpoonIconThinDuotone } from "../static/duotone/b.js";
import { BowlSpoonIconLight as BowlSpoonIconLightSharp, BowlSpoonIconRegular as BowlSpoonIconRegularSharp, BowlSpoonIconSolid as BowlSpoonIconSolidSharp, BowlSpoonIconThin as BowlSpoonIconThinSharp } from "../static/sharp/b.js";
import { BowlSpoonIconLight as BowlSpoonIconLightSharpDuotone, BowlSpoonIconRegular as BowlSpoonIconRegularSharpDuotone, BowlSpoonIconSolid as BowlSpoonIconSolidSharpDuotone, BowlSpoonIconThin as BowlSpoonIconThinSharpDuotone } from "../static/sharp-duotone/b.js";
import { BowlSpoonIconSolid as BowlSpoonIconSolidVellum } from "../static/vellum/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BowlSpoonIconLightClassic,
    "regular": BowlSpoonIconRegularClassic,
    "solid": BowlSpoonIconSolidClassic,
    "thin": BowlSpoonIconThinClassic,
  },
  "duotone": {
    "default": BowlSpoonIconDefaultDuotone,
    "light": BowlSpoonIconLightDuotone,
    "regular": BowlSpoonIconRegularDuotone,
    "thin": BowlSpoonIconThinDuotone,
  },
  "sharp": {
    "light": BowlSpoonIconLightSharp,
    "regular": BowlSpoonIconRegularSharp,
    "solid": BowlSpoonIconSolidSharp,
    "thin": BowlSpoonIconThinSharp,
  },
  "sharp-duotone": {
    "light": BowlSpoonIconLightSharpDuotone,
    "regular": BowlSpoonIconRegularSharpDuotone,
    "solid": BowlSpoonIconSolidSharpDuotone,
    "thin": BowlSpoonIconThinSharpDuotone,
  },
  "vellum": {
    "solid": BowlSpoonIconSolidVellum,
  },
};

export const BowlSpoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
