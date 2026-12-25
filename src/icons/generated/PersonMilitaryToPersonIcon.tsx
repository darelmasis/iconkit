import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonMilitaryToPersonIconLight as PersonMilitaryToPersonIconLightClassic, PersonMilitaryToPersonIconRegular as PersonMilitaryToPersonIconRegularClassic, PersonMilitaryToPersonIconSolid as PersonMilitaryToPersonIconSolidClassic, PersonMilitaryToPersonIconThin as PersonMilitaryToPersonIconThinClassic } from "../static/classic/p.js";
import { PersonMilitaryToPersonIconDefault as PersonMilitaryToPersonIconDefaultDuotone, PersonMilitaryToPersonIconLight as PersonMilitaryToPersonIconLightDuotone, PersonMilitaryToPersonIconRegular as PersonMilitaryToPersonIconRegularDuotone, PersonMilitaryToPersonIconThin as PersonMilitaryToPersonIconThinDuotone } from "../static/duotone/p.js";
import { PersonMilitaryToPersonIconLight as PersonMilitaryToPersonIconLightSharp, PersonMilitaryToPersonIconRegular as PersonMilitaryToPersonIconRegularSharp, PersonMilitaryToPersonIconSolid as PersonMilitaryToPersonIconSolidSharp, PersonMilitaryToPersonIconThin as PersonMilitaryToPersonIconThinSharp } from "../static/sharp/p.js";
import { PersonMilitaryToPersonIconLight as PersonMilitaryToPersonIconLightSharpDuotone, PersonMilitaryToPersonIconRegular as PersonMilitaryToPersonIconRegularSharpDuotone, PersonMilitaryToPersonIconSolid as PersonMilitaryToPersonIconSolidSharpDuotone, PersonMilitaryToPersonIconThin as PersonMilitaryToPersonIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonMilitaryToPersonIconLightClassic,
    "regular": PersonMilitaryToPersonIconRegularClassic,
    "solid": PersonMilitaryToPersonIconSolidClassic,
    "thin": PersonMilitaryToPersonIconThinClassic,
  },
  "duotone": {
    "default": PersonMilitaryToPersonIconDefaultDuotone,
    "light": PersonMilitaryToPersonIconLightDuotone,
    "regular": PersonMilitaryToPersonIconRegularDuotone,
    "thin": PersonMilitaryToPersonIconThinDuotone,
  },
  "sharp": {
    "light": PersonMilitaryToPersonIconLightSharp,
    "regular": PersonMilitaryToPersonIconRegularSharp,
    "solid": PersonMilitaryToPersonIconSolidSharp,
    "thin": PersonMilitaryToPersonIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonMilitaryToPersonIconLightSharpDuotone,
    "regular": PersonMilitaryToPersonIconRegularSharpDuotone,
    "solid": PersonMilitaryToPersonIconSolidSharpDuotone,
    "thin": PersonMilitaryToPersonIconThinSharpDuotone,
  },
};

export const PersonMilitaryToPersonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
