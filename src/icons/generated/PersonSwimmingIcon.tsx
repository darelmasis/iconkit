import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonSwimmingIconLight as PersonSwimmingIconLightClassic, PersonSwimmingIconRegular as PersonSwimmingIconRegularClassic, PersonSwimmingIconSolid as PersonSwimmingIconSolidClassic, PersonSwimmingIconThin as PersonSwimmingIconThinClassic } from "../static/classic/p.js";
import { PersonSwimmingIconDefault as PersonSwimmingIconDefaultDuotone, PersonSwimmingIconLight as PersonSwimmingIconLightDuotone, PersonSwimmingIconRegular as PersonSwimmingIconRegularDuotone, PersonSwimmingIconThin as PersonSwimmingIconThinDuotone } from "../static/duotone/p.js";
import { PersonSwimmingIconLight as PersonSwimmingIconLightSharp, PersonSwimmingIconRegular as PersonSwimmingIconRegularSharp, PersonSwimmingIconSolid as PersonSwimmingIconSolidSharp, PersonSwimmingIconThin as PersonSwimmingIconThinSharp } from "../static/sharp/p.js";
import { PersonSwimmingIconLight as PersonSwimmingIconLightSharpDuotone, PersonSwimmingIconRegular as PersonSwimmingIconRegularSharpDuotone, PersonSwimmingIconSolid as PersonSwimmingIconSolidSharpDuotone, PersonSwimmingIconThin as PersonSwimmingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonSwimmingIconLightClassic,
    "regular": PersonSwimmingIconRegularClassic,
    "solid": PersonSwimmingIconSolidClassic,
    "thin": PersonSwimmingIconThinClassic,
  },
  "duotone": {
    "default": PersonSwimmingIconDefaultDuotone,
    "light": PersonSwimmingIconLightDuotone,
    "regular": PersonSwimmingIconRegularDuotone,
    "thin": PersonSwimmingIconThinDuotone,
  },
  "sharp": {
    "light": PersonSwimmingIconLightSharp,
    "regular": PersonSwimmingIconRegularSharp,
    "solid": PersonSwimmingIconSolidSharp,
    "thin": PersonSwimmingIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonSwimmingIconLightSharpDuotone,
    "regular": PersonSwimmingIconRegularSharpDuotone,
    "solid": PersonSwimmingIconSolidSharpDuotone,
    "thin": PersonSwimmingIconThinSharpDuotone,
  },
};

export const PersonSwimmingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
