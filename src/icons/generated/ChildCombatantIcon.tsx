import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChildCombatantIconLight as ChildCombatantIconLightClassic, ChildCombatantIconRegular as ChildCombatantIconRegularClassic, ChildCombatantIconSolid as ChildCombatantIconSolidClassic, ChildCombatantIconThin as ChildCombatantIconThinClassic } from "../static/classic/c.js";
import { ChildCombatantIconDefault as ChildCombatantIconDefaultDuotone, ChildCombatantIconLight as ChildCombatantIconLightDuotone, ChildCombatantIconRegular as ChildCombatantIconRegularDuotone, ChildCombatantIconThin as ChildCombatantIconThinDuotone } from "../static/duotone/c.js";
import { ChildCombatantIconLight as ChildCombatantIconLightSharp, ChildCombatantIconRegular as ChildCombatantIconRegularSharp, ChildCombatantIconSolid as ChildCombatantIconSolidSharp, ChildCombatantIconThin as ChildCombatantIconThinSharp } from "../static/sharp/c.js";
import { ChildCombatantIconLight as ChildCombatantIconLightSharpDuotone, ChildCombatantIconRegular as ChildCombatantIconRegularSharpDuotone, ChildCombatantIconSolid as ChildCombatantIconSolidSharpDuotone, ChildCombatantIconThin as ChildCombatantIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChildCombatantIconLightClassic,
    "regular": ChildCombatantIconRegularClassic,
    "solid": ChildCombatantIconSolidClassic,
    "thin": ChildCombatantIconThinClassic,
  },
  "duotone": {
    "default": ChildCombatantIconDefaultDuotone,
    "light": ChildCombatantIconLightDuotone,
    "regular": ChildCombatantIconRegularDuotone,
    "thin": ChildCombatantIconThinDuotone,
  },
  "sharp": {
    "light": ChildCombatantIconLightSharp,
    "regular": ChildCombatantIconRegularSharp,
    "solid": ChildCombatantIconSolidSharp,
    "thin": ChildCombatantIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChildCombatantIconLightSharpDuotone,
    "regular": ChildCombatantIconRegularSharpDuotone,
    "solid": ChildCombatantIconSolidSharpDuotone,
    "thin": ChildCombatantIconThinSharpDuotone,
  },
};

export const ChildCombatantIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
