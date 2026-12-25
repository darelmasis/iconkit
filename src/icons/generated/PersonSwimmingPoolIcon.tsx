import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonSwimmingPoolIconLight as PersonSwimmingPoolIconLightClassic, PersonSwimmingPoolIconRegular as PersonSwimmingPoolIconRegularClassic, PersonSwimmingPoolIconSolid as PersonSwimmingPoolIconSolidClassic, PersonSwimmingPoolIconThin as PersonSwimmingPoolIconThinClassic } from "../static/classic/p.js";
import { PersonSwimmingPoolIconDefault as PersonSwimmingPoolIconDefaultDuotone, PersonSwimmingPoolIconLight as PersonSwimmingPoolIconLightDuotone, PersonSwimmingPoolIconRegular as PersonSwimmingPoolIconRegularDuotone, PersonSwimmingPoolIconThin as PersonSwimmingPoolIconThinDuotone } from "../static/duotone/p.js";
import { PersonSwimmingPoolIconLight as PersonSwimmingPoolIconLightSharp, PersonSwimmingPoolIconRegular as PersonSwimmingPoolIconRegularSharp, PersonSwimmingPoolIconSolid as PersonSwimmingPoolIconSolidSharp, PersonSwimmingPoolIconThin as PersonSwimmingPoolIconThinSharp } from "../static/sharp/p.js";
import { PersonSwimmingPoolIconLight as PersonSwimmingPoolIconLightSharpDuotone, PersonSwimmingPoolIconRegular as PersonSwimmingPoolIconRegularSharpDuotone, PersonSwimmingPoolIconSolid as PersonSwimmingPoolIconSolidSharpDuotone, PersonSwimmingPoolIconThin as PersonSwimmingPoolIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonSwimmingPoolIconLightClassic,
    "regular": PersonSwimmingPoolIconRegularClassic,
    "solid": PersonSwimmingPoolIconSolidClassic,
    "thin": PersonSwimmingPoolIconThinClassic,
  },
  "duotone": {
    "default": PersonSwimmingPoolIconDefaultDuotone,
    "light": PersonSwimmingPoolIconLightDuotone,
    "regular": PersonSwimmingPoolIconRegularDuotone,
    "thin": PersonSwimmingPoolIconThinDuotone,
  },
  "sharp": {
    "light": PersonSwimmingPoolIconLightSharp,
    "regular": PersonSwimmingPoolIconRegularSharp,
    "solid": PersonSwimmingPoolIconSolidSharp,
    "thin": PersonSwimmingPoolIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonSwimmingPoolIconLightSharpDuotone,
    "regular": PersonSwimmingPoolIconRegularSharpDuotone,
    "solid": PersonSwimmingPoolIconSolidSharpDuotone,
    "thin": PersonSwimmingPoolIconThinSharpDuotone,
  },
};

export const PersonSwimmingPoolIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
