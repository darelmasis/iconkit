import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MasksTheaterIconLight as MasksTheaterIconLightClassic, MasksTheaterIconRegular as MasksTheaterIconRegularClassic, MasksTheaterIconSolid as MasksTheaterIconSolidClassic, MasksTheaterIconThin as MasksTheaterIconThinClassic } from "../static/classic/m.js";
import { MasksTheaterIconDefault as MasksTheaterIconDefaultDuotone, MasksTheaterIconLight as MasksTheaterIconLightDuotone, MasksTheaterIconRegular as MasksTheaterIconRegularDuotone, MasksTheaterIconThin as MasksTheaterIconThinDuotone } from "../static/duotone/m.js";
import { MasksTheaterIconLight as MasksTheaterIconLightSharp, MasksTheaterIconRegular as MasksTheaterIconRegularSharp, MasksTheaterIconSolid as MasksTheaterIconSolidSharp, MasksTheaterIconThin as MasksTheaterIconThinSharp } from "../static/sharp/m.js";
import { MasksTheaterIconLight as MasksTheaterIconLightSharpDuotone, MasksTheaterIconRegular as MasksTheaterIconRegularSharpDuotone, MasksTheaterIconSolid as MasksTheaterIconSolidSharpDuotone, MasksTheaterIconThin as MasksTheaterIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MasksTheaterIconLightClassic,
    "regular": MasksTheaterIconRegularClassic,
    "solid": MasksTheaterIconSolidClassic,
    "thin": MasksTheaterIconThinClassic,
  },
  "duotone": {
    "default": MasksTheaterIconDefaultDuotone,
    "light": MasksTheaterIconLightDuotone,
    "regular": MasksTheaterIconRegularDuotone,
    "thin": MasksTheaterIconThinDuotone,
  },
  "sharp": {
    "light": MasksTheaterIconLightSharp,
    "regular": MasksTheaterIconRegularSharp,
    "solid": MasksTheaterIconSolidSharp,
    "thin": MasksTheaterIconThinSharp,
  },
  "sharp-duotone": {
    "light": MasksTheaterIconLightSharpDuotone,
    "regular": MasksTheaterIconRegularSharpDuotone,
    "solid": MasksTheaterIconSolidSharpDuotone,
    "thin": MasksTheaterIconThinSharpDuotone,
  },
};

export const MasksTheaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
