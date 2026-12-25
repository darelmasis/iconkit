import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MugTeaIconLight as MugTeaIconLightClassic, MugTeaIconRegular as MugTeaIconRegularClassic, MugTeaIconSolid as MugTeaIconSolidClassic, MugTeaIconThin as MugTeaIconThinClassic } from "../static/classic/m.js";
import { MugTeaIconDefault as MugTeaIconDefaultDuotone, MugTeaIconLight as MugTeaIconLightDuotone, MugTeaIconRegular as MugTeaIconRegularDuotone, MugTeaIconThin as MugTeaIconThinDuotone } from "../static/duotone/m.js";
import { MugTeaIconLight as MugTeaIconLightSharp, MugTeaIconRegular as MugTeaIconRegularSharp, MugTeaIconSolid as MugTeaIconSolidSharp, MugTeaIconThin as MugTeaIconThinSharp } from "../static/sharp/m.js";
import { MugTeaIconLight as MugTeaIconLightSharpDuotone, MugTeaIconRegular as MugTeaIconRegularSharpDuotone, MugTeaIconSolid as MugTeaIconSolidSharpDuotone, MugTeaIconThin as MugTeaIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MugTeaIconLightClassic,
    "regular": MugTeaIconRegularClassic,
    "solid": MugTeaIconSolidClassic,
    "thin": MugTeaIconThinClassic,
  },
  "duotone": {
    "default": MugTeaIconDefaultDuotone,
    "light": MugTeaIconLightDuotone,
    "regular": MugTeaIconRegularDuotone,
    "thin": MugTeaIconThinDuotone,
  },
  "sharp": {
    "light": MugTeaIconLightSharp,
    "regular": MugTeaIconRegularSharp,
    "solid": MugTeaIconSolidSharp,
    "thin": MugTeaIconThinSharp,
  },
  "sharp-duotone": {
    "light": MugTeaIconLightSharpDuotone,
    "regular": MugTeaIconRegularSharpDuotone,
    "solid": MugTeaIconSolidSharpDuotone,
    "thin": MugTeaIconThinSharpDuotone,
  },
};

export const MugTeaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
