import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonFallingBurstIconLight as PersonFallingBurstIconLightClassic, PersonFallingBurstIconRegular as PersonFallingBurstIconRegularClassic, PersonFallingBurstIconSolid as PersonFallingBurstIconSolidClassic, PersonFallingBurstIconThin as PersonFallingBurstIconThinClassic } from "../static/classic/p.js";
import { PersonFallingBurstIconDefault as PersonFallingBurstIconDefaultDuotone, PersonFallingBurstIconLight as PersonFallingBurstIconLightDuotone, PersonFallingBurstIconRegular as PersonFallingBurstIconRegularDuotone, PersonFallingBurstIconThin as PersonFallingBurstIconThinDuotone } from "../static/duotone/p.js";
import { PersonFallingBurstIconLight as PersonFallingBurstIconLightSharp, PersonFallingBurstIconRegular as PersonFallingBurstIconRegularSharp, PersonFallingBurstIconSolid as PersonFallingBurstIconSolidSharp, PersonFallingBurstIconThin as PersonFallingBurstIconThinSharp } from "../static/sharp/p.js";
import { PersonFallingBurstIconLight as PersonFallingBurstIconLightSharpDuotone, PersonFallingBurstIconRegular as PersonFallingBurstIconRegularSharpDuotone, PersonFallingBurstIconSolid as PersonFallingBurstIconSolidSharpDuotone, PersonFallingBurstIconThin as PersonFallingBurstIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonFallingBurstIconLightClassic,
    "regular": PersonFallingBurstIconRegularClassic,
    "solid": PersonFallingBurstIconSolidClassic,
    "thin": PersonFallingBurstIconThinClassic,
  },
  "duotone": {
    "default": PersonFallingBurstIconDefaultDuotone,
    "light": PersonFallingBurstIconLightDuotone,
    "regular": PersonFallingBurstIconRegularDuotone,
    "thin": PersonFallingBurstIconThinDuotone,
  },
  "sharp": {
    "light": PersonFallingBurstIconLightSharp,
    "regular": PersonFallingBurstIconRegularSharp,
    "solid": PersonFallingBurstIconSolidSharp,
    "thin": PersonFallingBurstIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonFallingBurstIconLightSharpDuotone,
    "regular": PersonFallingBurstIconRegularSharpDuotone,
    "solid": PersonFallingBurstIconSolidSharpDuotone,
    "thin": PersonFallingBurstIconThinSharpDuotone,
  },
};

export const PersonFallingBurstIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
