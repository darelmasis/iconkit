import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FieldHockeyStickIconLight as FieldHockeyStickIconLightClassic, FieldHockeyStickIconRegular as FieldHockeyStickIconRegularClassic, FieldHockeyStickIconSolid as FieldHockeyStickIconSolidClassic, FieldHockeyStickIconThin as FieldHockeyStickIconThinClassic } from "../static/classic/f.js";
import { FieldHockeyStickIconDefault as FieldHockeyStickIconDefaultDuotone, FieldHockeyStickIconLight as FieldHockeyStickIconLightDuotone, FieldHockeyStickIconRegular as FieldHockeyStickIconRegularDuotone, FieldHockeyStickIconThin as FieldHockeyStickIconThinDuotone } from "../static/duotone/f.js";
import { FieldHockeyStickIconLight as FieldHockeyStickIconLightSharp, FieldHockeyStickIconRegular as FieldHockeyStickIconRegularSharp, FieldHockeyStickIconSolid as FieldHockeyStickIconSolidSharp, FieldHockeyStickIconThin as FieldHockeyStickIconThinSharp } from "../static/sharp/f.js";
import { FieldHockeyStickIconLight as FieldHockeyStickIconLightSharpDuotone, FieldHockeyStickIconRegular as FieldHockeyStickIconRegularSharpDuotone, FieldHockeyStickIconSolid as FieldHockeyStickIconSolidSharpDuotone, FieldHockeyStickIconThin as FieldHockeyStickIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FieldHockeyStickIconLightClassic,
    "regular": FieldHockeyStickIconRegularClassic,
    "solid": FieldHockeyStickIconSolidClassic,
    "thin": FieldHockeyStickIconThinClassic,
  },
  "duotone": {
    "default": FieldHockeyStickIconDefaultDuotone,
    "light": FieldHockeyStickIconLightDuotone,
    "regular": FieldHockeyStickIconRegularDuotone,
    "thin": FieldHockeyStickIconThinDuotone,
  },
  "sharp": {
    "light": FieldHockeyStickIconLightSharp,
    "regular": FieldHockeyStickIconRegularSharp,
    "solid": FieldHockeyStickIconSolidSharp,
    "thin": FieldHockeyStickIconThinSharp,
  },
  "sharp-duotone": {
    "light": FieldHockeyStickIconLightSharpDuotone,
    "regular": FieldHockeyStickIconRegularSharpDuotone,
    "solid": FieldHockeyStickIconSolidSharpDuotone,
    "thin": FieldHockeyStickIconThinSharpDuotone,
  },
};

export const FieldHockeyStickIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
