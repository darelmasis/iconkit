import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonCircleXmarkIconLight as PersonCircleXmarkIconLightClassic, PersonCircleXmarkIconRegular as PersonCircleXmarkIconRegularClassic, PersonCircleXmarkIconSolid as PersonCircleXmarkIconSolidClassic, PersonCircleXmarkIconThin as PersonCircleXmarkIconThinClassic } from "../static/classic/p.js";
import { PersonCircleXmarkIconDefault as PersonCircleXmarkIconDefaultDuotone, PersonCircleXmarkIconLight as PersonCircleXmarkIconLightDuotone, PersonCircleXmarkIconRegular as PersonCircleXmarkIconRegularDuotone, PersonCircleXmarkIconThin as PersonCircleXmarkIconThinDuotone } from "../static/duotone/p.js";
import { PersonCircleXmarkIconLight as PersonCircleXmarkIconLightSharp, PersonCircleXmarkIconRegular as PersonCircleXmarkIconRegularSharp, PersonCircleXmarkIconSolid as PersonCircleXmarkIconSolidSharp, PersonCircleXmarkIconThin as PersonCircleXmarkIconThinSharp } from "../static/sharp/p.js";
import { PersonCircleXmarkIconLight as PersonCircleXmarkIconLightSharpDuotone, PersonCircleXmarkIconRegular as PersonCircleXmarkIconRegularSharpDuotone, PersonCircleXmarkIconSolid as PersonCircleXmarkIconSolidSharpDuotone, PersonCircleXmarkIconThin as PersonCircleXmarkIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonCircleXmarkIconLightClassic,
    "regular": PersonCircleXmarkIconRegularClassic,
    "solid": PersonCircleXmarkIconSolidClassic,
    "thin": PersonCircleXmarkIconThinClassic,
  },
  "duotone": {
    "default": PersonCircleXmarkIconDefaultDuotone,
    "light": PersonCircleXmarkIconLightDuotone,
    "regular": PersonCircleXmarkIconRegularDuotone,
    "thin": PersonCircleXmarkIconThinDuotone,
  },
  "sharp": {
    "light": PersonCircleXmarkIconLightSharp,
    "regular": PersonCircleXmarkIconRegularSharp,
    "solid": PersonCircleXmarkIconSolidSharp,
    "thin": PersonCircleXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonCircleXmarkIconLightSharpDuotone,
    "regular": PersonCircleXmarkIconRegularSharpDuotone,
    "solid": PersonCircleXmarkIconSolidSharpDuotone,
    "thin": PersonCircleXmarkIconThinSharpDuotone,
  },
};

export const PersonCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
