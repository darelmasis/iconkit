import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonCarryEmptyIconLight as PersonCarryEmptyIconLightClassic, PersonCarryEmptyIconRegular as PersonCarryEmptyIconRegularClassic, PersonCarryEmptyIconSolid as PersonCarryEmptyIconSolidClassic, PersonCarryEmptyIconThin as PersonCarryEmptyIconThinClassic } from "../static/classic/p.js";
import { PersonCarryEmptyIconDefault as PersonCarryEmptyIconDefaultDuotone, PersonCarryEmptyIconLight as PersonCarryEmptyIconLightDuotone, PersonCarryEmptyIconRegular as PersonCarryEmptyIconRegularDuotone, PersonCarryEmptyIconThin as PersonCarryEmptyIconThinDuotone } from "../static/duotone/p.js";
import { PersonCarryEmptyIconLight as PersonCarryEmptyIconLightSharp, PersonCarryEmptyIconRegular as PersonCarryEmptyIconRegularSharp, PersonCarryEmptyIconSolid as PersonCarryEmptyIconSolidSharp, PersonCarryEmptyIconThin as PersonCarryEmptyIconThinSharp } from "../static/sharp/p.js";
import { PersonCarryEmptyIconLight as PersonCarryEmptyIconLightSharpDuotone, PersonCarryEmptyIconRegular as PersonCarryEmptyIconRegularSharpDuotone, PersonCarryEmptyIconSolid as PersonCarryEmptyIconSolidSharpDuotone, PersonCarryEmptyIconThin as PersonCarryEmptyIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonCarryEmptyIconLightClassic,
    "regular": PersonCarryEmptyIconRegularClassic,
    "solid": PersonCarryEmptyIconSolidClassic,
    "thin": PersonCarryEmptyIconThinClassic,
  },
  "duotone": {
    "default": PersonCarryEmptyIconDefaultDuotone,
    "light": PersonCarryEmptyIconLightDuotone,
    "regular": PersonCarryEmptyIconRegularDuotone,
    "thin": PersonCarryEmptyIconThinDuotone,
  },
  "sharp": {
    "light": PersonCarryEmptyIconLightSharp,
    "regular": PersonCarryEmptyIconRegularSharp,
    "solid": PersonCarryEmptyIconSolidSharp,
    "thin": PersonCarryEmptyIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonCarryEmptyIconLightSharpDuotone,
    "regular": PersonCarryEmptyIconRegularSharpDuotone,
    "solid": PersonCarryEmptyIconSolidSharpDuotone,
    "thin": PersonCarryEmptyIconThinSharpDuotone,
  },
};

export const PersonCarryEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
