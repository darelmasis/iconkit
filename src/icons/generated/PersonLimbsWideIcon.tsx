import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonLimbsWideIconLight as PersonLimbsWideIconLightClassic, PersonLimbsWideIconRegular as PersonLimbsWideIconRegularClassic, PersonLimbsWideIconSolid as PersonLimbsWideIconSolidClassic, PersonLimbsWideIconThin as PersonLimbsWideIconThinClassic } from "../static/classic/p.js";
import { PersonLimbsWideIconDefault as PersonLimbsWideIconDefaultDuotone, PersonLimbsWideIconLight as PersonLimbsWideIconLightDuotone, PersonLimbsWideIconRegular as PersonLimbsWideIconRegularDuotone, PersonLimbsWideIconThin as PersonLimbsWideIconThinDuotone } from "../static/duotone/p.js";
import { PersonLimbsWideIconLight as PersonLimbsWideIconLightSharp, PersonLimbsWideIconRegular as PersonLimbsWideIconRegularSharp, PersonLimbsWideIconSolid as PersonLimbsWideIconSolidSharp, PersonLimbsWideIconThin as PersonLimbsWideIconThinSharp } from "../static/sharp/p.js";
import { PersonLimbsWideIconLight as PersonLimbsWideIconLightSharpDuotone, PersonLimbsWideIconRegular as PersonLimbsWideIconRegularSharpDuotone, PersonLimbsWideIconSolid as PersonLimbsWideIconSolidSharpDuotone, PersonLimbsWideIconThin as PersonLimbsWideIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonLimbsWideIconLightClassic,
    "regular": PersonLimbsWideIconRegularClassic,
    "solid": PersonLimbsWideIconSolidClassic,
    "thin": PersonLimbsWideIconThinClassic,
  },
  "duotone": {
    "default": PersonLimbsWideIconDefaultDuotone,
    "light": PersonLimbsWideIconLightDuotone,
    "regular": PersonLimbsWideIconRegularDuotone,
    "thin": PersonLimbsWideIconThinDuotone,
  },
  "sharp": {
    "light": PersonLimbsWideIconLightSharp,
    "regular": PersonLimbsWideIconRegularSharp,
    "solid": PersonLimbsWideIconSolidSharp,
    "thin": PersonLimbsWideIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonLimbsWideIconLightSharpDuotone,
    "regular": PersonLimbsWideIconRegularSharpDuotone,
    "solid": PersonLimbsWideIconSolidSharpDuotone,
    "thin": PersonLimbsWideIconThinSharpDuotone,
  },
};

export const PersonLimbsWideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
