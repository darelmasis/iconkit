import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonCircleCheckIconLight as PersonCircleCheckIconLightClassic, PersonCircleCheckIconRegular as PersonCircleCheckIconRegularClassic, PersonCircleCheckIconSolid as PersonCircleCheckIconSolidClassic, PersonCircleCheckIconThin as PersonCircleCheckIconThinClassic } from "../static/classic/p.js";
import { PersonCircleCheckIconDefault as PersonCircleCheckIconDefaultDuotone, PersonCircleCheckIconLight as PersonCircleCheckIconLightDuotone, PersonCircleCheckIconRegular as PersonCircleCheckIconRegularDuotone, PersonCircleCheckIconThin as PersonCircleCheckIconThinDuotone } from "../static/duotone/p.js";
import { PersonCircleCheckIconLight as PersonCircleCheckIconLightSharp, PersonCircleCheckIconRegular as PersonCircleCheckIconRegularSharp, PersonCircleCheckIconSolid as PersonCircleCheckIconSolidSharp, PersonCircleCheckIconThin as PersonCircleCheckIconThinSharp } from "../static/sharp/p.js";
import { PersonCircleCheckIconLight as PersonCircleCheckIconLightSharpDuotone, PersonCircleCheckIconRegular as PersonCircleCheckIconRegularSharpDuotone, PersonCircleCheckIconSolid as PersonCircleCheckIconSolidSharpDuotone, PersonCircleCheckIconThin as PersonCircleCheckIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonCircleCheckIconLightClassic,
    "regular": PersonCircleCheckIconRegularClassic,
    "solid": PersonCircleCheckIconSolidClassic,
    "thin": PersonCircleCheckIconThinClassic,
  },
  "duotone": {
    "default": PersonCircleCheckIconDefaultDuotone,
    "light": PersonCircleCheckIconLightDuotone,
    "regular": PersonCircleCheckIconRegularDuotone,
    "thin": PersonCircleCheckIconThinDuotone,
  },
  "sharp": {
    "light": PersonCircleCheckIconLightSharp,
    "regular": PersonCircleCheckIconRegularSharp,
    "solid": PersonCircleCheckIconSolidSharp,
    "thin": PersonCircleCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonCircleCheckIconLightSharpDuotone,
    "regular": PersonCircleCheckIconRegularSharpDuotone,
    "solid": PersonCircleCheckIconSolidSharpDuotone,
    "thin": PersonCircleCheckIconThinSharpDuotone,
  },
};

export const PersonCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
