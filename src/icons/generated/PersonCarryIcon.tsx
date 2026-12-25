import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonCarryIconLight as PersonCarryIconLightClassic, PersonCarryIconRegular as PersonCarryIconRegularClassic, PersonCarryIconSolid as PersonCarryIconSolidClassic, PersonCarryIconThin as PersonCarryIconThinClassic } from "../static/classic/p.js";
import { PersonCarryIconDefault as PersonCarryIconDefaultDuotone, PersonCarryIconLight as PersonCarryIconLightDuotone, PersonCarryIconRegular as PersonCarryIconRegularDuotone, PersonCarryIconThin as PersonCarryIconThinDuotone } from "../static/duotone/p.js";
import { PersonCarryIconLight as PersonCarryIconLightSharp, PersonCarryIconRegular as PersonCarryIconRegularSharp, PersonCarryIconSolid as PersonCarryIconSolidSharp, PersonCarryIconThin as PersonCarryIconThinSharp } from "../static/sharp/p.js";
import { PersonCarryIconLight as PersonCarryIconLightSharpDuotone, PersonCarryIconRegular as PersonCarryIconRegularSharpDuotone, PersonCarryIconSolid as PersonCarryIconSolidSharpDuotone, PersonCarryIconThin as PersonCarryIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonCarryIconLightClassic,
    "regular": PersonCarryIconRegularClassic,
    "solid": PersonCarryIconSolidClassic,
    "thin": PersonCarryIconThinClassic,
  },
  "duotone": {
    "default": PersonCarryIconDefaultDuotone,
    "light": PersonCarryIconLightDuotone,
    "regular": PersonCarryIconRegularDuotone,
    "thin": PersonCarryIconThinDuotone,
  },
  "sharp": {
    "light": PersonCarryIconLightSharp,
    "regular": PersonCarryIconRegularSharp,
    "solid": PersonCarryIconSolidSharp,
    "thin": PersonCarryIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonCarryIconLightSharpDuotone,
    "regular": PersonCarryIconRegularSharpDuotone,
    "solid": PersonCarryIconSolidSharpDuotone,
    "thin": PersonCarryIconThinSharpDuotone,
  },
};

export const PersonCarryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
