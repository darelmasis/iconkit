import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonSnowmobilingIconLight as PersonSnowmobilingIconLightClassic, PersonSnowmobilingIconRegular as PersonSnowmobilingIconRegularClassic, PersonSnowmobilingIconSolid as PersonSnowmobilingIconSolidClassic, PersonSnowmobilingIconThin as PersonSnowmobilingIconThinClassic } from "../static/classic/p.js";
import { PersonSnowmobilingIconDefault as PersonSnowmobilingIconDefaultDuotone, PersonSnowmobilingIconLight as PersonSnowmobilingIconLightDuotone, PersonSnowmobilingIconRegular as PersonSnowmobilingIconRegularDuotone, PersonSnowmobilingIconThin as PersonSnowmobilingIconThinDuotone } from "../static/duotone/p.js";
import { PersonSnowmobilingIconLight as PersonSnowmobilingIconLightSharp, PersonSnowmobilingIconRegular as PersonSnowmobilingIconRegularSharp, PersonSnowmobilingIconSolid as PersonSnowmobilingIconSolidSharp, PersonSnowmobilingIconThin as PersonSnowmobilingIconThinSharp } from "../static/sharp/p.js";
import { PersonSnowmobilingIconLight as PersonSnowmobilingIconLightSharpDuotone, PersonSnowmobilingIconRegular as PersonSnowmobilingIconRegularSharpDuotone, PersonSnowmobilingIconSolid as PersonSnowmobilingIconSolidSharpDuotone, PersonSnowmobilingIconThin as PersonSnowmobilingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonSnowmobilingIconLightClassic,
    "regular": PersonSnowmobilingIconRegularClassic,
    "solid": PersonSnowmobilingIconSolidClassic,
    "thin": PersonSnowmobilingIconThinClassic,
  },
  "duotone": {
    "default": PersonSnowmobilingIconDefaultDuotone,
    "light": PersonSnowmobilingIconLightDuotone,
    "regular": PersonSnowmobilingIconRegularDuotone,
    "thin": PersonSnowmobilingIconThinDuotone,
  },
  "sharp": {
    "light": PersonSnowmobilingIconLightSharp,
    "regular": PersonSnowmobilingIconRegularSharp,
    "solid": PersonSnowmobilingIconSolidSharp,
    "thin": PersonSnowmobilingIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonSnowmobilingIconLightSharpDuotone,
    "regular": PersonSnowmobilingIconRegularSharpDuotone,
    "solid": PersonSnowmobilingIconSolidSharpDuotone,
    "thin": PersonSnowmobilingIconThinSharpDuotone,
  },
};

export const PersonSnowmobilingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
