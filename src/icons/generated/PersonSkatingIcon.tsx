import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonSkatingIconLight as PersonSkatingIconLightClassic, PersonSkatingIconRegular as PersonSkatingIconRegularClassic, PersonSkatingIconSolid as PersonSkatingIconSolidClassic, PersonSkatingIconThin as PersonSkatingIconThinClassic } from "../static/classic/p.js";
import { PersonSkatingIconDefault as PersonSkatingIconDefaultDuotone, PersonSkatingIconLight as PersonSkatingIconLightDuotone, PersonSkatingIconRegular as PersonSkatingIconRegularDuotone, PersonSkatingIconThin as PersonSkatingIconThinDuotone } from "../static/duotone/p.js";
import { PersonSkatingIconLight as PersonSkatingIconLightSharp, PersonSkatingIconRegular as PersonSkatingIconRegularSharp, PersonSkatingIconSolid as PersonSkatingIconSolidSharp, PersonSkatingIconThin as PersonSkatingIconThinSharp } from "../static/sharp/p.js";
import { PersonSkatingIconLight as PersonSkatingIconLightSharpDuotone, PersonSkatingIconRegular as PersonSkatingIconRegularSharpDuotone, PersonSkatingIconSolid as PersonSkatingIconSolidSharpDuotone, PersonSkatingIconThin as PersonSkatingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonSkatingIconLightClassic,
    "regular": PersonSkatingIconRegularClassic,
    "solid": PersonSkatingIconSolidClassic,
    "thin": PersonSkatingIconThinClassic,
  },
  "duotone": {
    "default": PersonSkatingIconDefaultDuotone,
    "light": PersonSkatingIconLightDuotone,
    "regular": PersonSkatingIconRegularDuotone,
    "thin": PersonSkatingIconThinDuotone,
  },
  "sharp": {
    "light": PersonSkatingIconLightSharp,
    "regular": PersonSkatingIconRegularSharp,
    "solid": PersonSkatingIconSolidSharp,
    "thin": PersonSkatingIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonSkatingIconLightSharpDuotone,
    "regular": PersonSkatingIconRegularSharpDuotone,
    "solid": PersonSkatingIconSolidSharpDuotone,
    "thin": PersonSkatingIconThinSharpDuotone,
  },
};

export const PersonSkatingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
