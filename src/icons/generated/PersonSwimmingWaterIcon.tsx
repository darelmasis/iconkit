import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonSwimmingWaterIconLight as PersonSwimmingWaterIconLightClassic, PersonSwimmingWaterIconRegular as PersonSwimmingWaterIconRegularClassic, PersonSwimmingWaterIconSolid as PersonSwimmingWaterIconSolidClassic, PersonSwimmingWaterIconThin as PersonSwimmingWaterIconThinClassic } from "../static/classic/p.js";
import { PersonSwimmingWaterIconDefault as PersonSwimmingWaterIconDefaultDuotone, PersonSwimmingWaterIconLight as PersonSwimmingWaterIconLightDuotone, PersonSwimmingWaterIconRegular as PersonSwimmingWaterIconRegularDuotone, PersonSwimmingWaterIconThin as PersonSwimmingWaterIconThinDuotone } from "../static/duotone/p.js";
import { PersonSwimmingWaterIconLight as PersonSwimmingWaterIconLightSharp, PersonSwimmingWaterIconRegular as PersonSwimmingWaterIconRegularSharp, PersonSwimmingWaterIconSolid as PersonSwimmingWaterIconSolidSharp, PersonSwimmingWaterIconThin as PersonSwimmingWaterIconThinSharp } from "../static/sharp/p.js";
import { PersonSwimmingWaterIconLight as PersonSwimmingWaterIconLightSharpDuotone, PersonSwimmingWaterIconRegular as PersonSwimmingWaterIconRegularSharpDuotone, PersonSwimmingWaterIconSolid as PersonSwimmingWaterIconSolidSharpDuotone, PersonSwimmingWaterIconThin as PersonSwimmingWaterIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonSwimmingWaterIconLightClassic,
    "regular": PersonSwimmingWaterIconRegularClassic,
    "solid": PersonSwimmingWaterIconSolidClassic,
    "thin": PersonSwimmingWaterIconThinClassic,
  },
  "duotone": {
    "default": PersonSwimmingWaterIconDefaultDuotone,
    "light": PersonSwimmingWaterIconLightDuotone,
    "regular": PersonSwimmingWaterIconRegularDuotone,
    "thin": PersonSwimmingWaterIconThinDuotone,
  },
  "sharp": {
    "light": PersonSwimmingWaterIconLightSharp,
    "regular": PersonSwimmingWaterIconRegularSharp,
    "solid": PersonSwimmingWaterIconSolidSharp,
    "thin": PersonSwimmingWaterIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonSwimmingWaterIconLightSharpDuotone,
    "regular": PersonSwimmingWaterIconRegularSharpDuotone,
    "solid": PersonSwimmingWaterIconSolidSharpDuotone,
    "thin": PersonSwimmingWaterIconThinSharpDuotone,
  },
};

export const PersonSwimmingWaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
