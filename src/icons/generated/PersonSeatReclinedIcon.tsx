import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonSeatReclinedIconLight as PersonSeatReclinedIconLightClassic, PersonSeatReclinedIconRegular as PersonSeatReclinedIconRegularClassic, PersonSeatReclinedIconSolid as PersonSeatReclinedIconSolidClassic, PersonSeatReclinedIconThin as PersonSeatReclinedIconThinClassic } from "../static/classic/p.js";
import { PersonSeatReclinedIconDefault as PersonSeatReclinedIconDefaultDuotone, PersonSeatReclinedIconLight as PersonSeatReclinedIconLightDuotone, PersonSeatReclinedIconRegular as PersonSeatReclinedIconRegularDuotone, PersonSeatReclinedIconThin as PersonSeatReclinedIconThinDuotone } from "../static/duotone/p.js";
import { PersonSeatReclinedIconLight as PersonSeatReclinedIconLightSharp, PersonSeatReclinedIconRegular as PersonSeatReclinedIconRegularSharp, PersonSeatReclinedIconSolid as PersonSeatReclinedIconSolidSharp, PersonSeatReclinedIconThin as PersonSeatReclinedIconThinSharp } from "../static/sharp/p.js";
import { PersonSeatReclinedIconLight as PersonSeatReclinedIconLightSharpDuotone, PersonSeatReclinedIconRegular as PersonSeatReclinedIconRegularSharpDuotone, PersonSeatReclinedIconSolid as PersonSeatReclinedIconSolidSharpDuotone, PersonSeatReclinedIconThin as PersonSeatReclinedIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonSeatReclinedIconLightClassic,
    "regular": PersonSeatReclinedIconRegularClassic,
    "solid": PersonSeatReclinedIconSolidClassic,
    "thin": PersonSeatReclinedIconThinClassic,
  },
  "duotone": {
    "default": PersonSeatReclinedIconDefaultDuotone,
    "light": PersonSeatReclinedIconLightDuotone,
    "regular": PersonSeatReclinedIconRegularDuotone,
    "thin": PersonSeatReclinedIconThinDuotone,
  },
  "sharp": {
    "light": PersonSeatReclinedIconLightSharp,
    "regular": PersonSeatReclinedIconRegularSharp,
    "solid": PersonSeatReclinedIconSolidSharp,
    "thin": PersonSeatReclinedIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonSeatReclinedIconLightSharpDuotone,
    "regular": PersonSeatReclinedIconRegularSharpDuotone,
    "solid": PersonSeatReclinedIconSolidSharpDuotone,
    "thin": PersonSeatReclinedIconThinSharpDuotone,
  },
};

export const PersonSeatReclinedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
