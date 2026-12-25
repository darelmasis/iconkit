import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FieldHockeyIconLight as FieldHockeyIconLightClassic, FieldHockeyIconRegular as FieldHockeyIconRegularClassic, FieldHockeyIconSolid as FieldHockeyIconSolidClassic, FieldHockeyIconThin as FieldHockeyIconThinClassic } from "../static/classic/f.js";
import { FieldHockeyIconDefault as FieldHockeyIconDefaultDuotone, FieldHockeyIconLight as FieldHockeyIconLightDuotone, FieldHockeyIconRegular as FieldHockeyIconRegularDuotone, FieldHockeyIconThin as FieldHockeyIconThinDuotone } from "../static/duotone/f.js";
import { FieldHockeyIconLight as FieldHockeyIconLightSharp, FieldHockeyIconRegular as FieldHockeyIconRegularSharp, FieldHockeyIconSolid as FieldHockeyIconSolidSharp, FieldHockeyIconThin as FieldHockeyIconThinSharp } from "../static/sharp/f.js";
import { FieldHockeyIconLight as FieldHockeyIconLightSharpDuotone, FieldHockeyIconRegular as FieldHockeyIconRegularSharpDuotone, FieldHockeyIconSolid as FieldHockeyIconSolidSharpDuotone, FieldHockeyIconThin as FieldHockeyIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FieldHockeyIconLightClassic,
    "regular": FieldHockeyIconRegularClassic,
    "solid": FieldHockeyIconSolidClassic,
    "thin": FieldHockeyIconThinClassic,
  },
  "duotone": {
    "default": FieldHockeyIconDefaultDuotone,
    "light": FieldHockeyIconLightDuotone,
    "regular": FieldHockeyIconRegularDuotone,
    "thin": FieldHockeyIconThinDuotone,
  },
  "sharp": {
    "light": FieldHockeyIconLightSharp,
    "regular": FieldHockeyIconRegularSharp,
    "solid": FieldHockeyIconSolidSharp,
    "thin": FieldHockeyIconThinSharp,
  },
  "sharp-duotone": {
    "light": FieldHockeyIconLightSharpDuotone,
    "regular": FieldHockeyIconRegularSharpDuotone,
    "solid": FieldHockeyIconSolidSharpDuotone,
    "thin": FieldHockeyIconThinSharpDuotone,
  },
};

export const FieldHockeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
