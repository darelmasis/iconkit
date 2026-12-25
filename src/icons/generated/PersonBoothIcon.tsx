import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonBoothIconLight as PersonBoothIconLightClassic, PersonBoothIconRegular as PersonBoothIconRegularClassic, PersonBoothIconSolid as PersonBoothIconSolidClassic, PersonBoothIconThin as PersonBoothIconThinClassic } from "../static/classic/p.js";
import { PersonBoothIconDefault as PersonBoothIconDefaultDuotone, PersonBoothIconLight as PersonBoothIconLightDuotone, PersonBoothIconRegular as PersonBoothIconRegularDuotone, PersonBoothIconThin as PersonBoothIconThinDuotone } from "../static/duotone/p.js";
import { PersonBoothIconLight as PersonBoothIconLightSharp, PersonBoothIconRegular as PersonBoothIconRegularSharp, PersonBoothIconSolid as PersonBoothIconSolidSharp, PersonBoothIconThin as PersonBoothIconThinSharp } from "../static/sharp/p.js";
import { PersonBoothIconLight as PersonBoothIconLightSharpDuotone, PersonBoothIconRegular as PersonBoothIconRegularSharpDuotone, PersonBoothIconSolid as PersonBoothIconSolidSharpDuotone, PersonBoothIconThin as PersonBoothIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonBoothIconLightClassic,
    "regular": PersonBoothIconRegularClassic,
    "solid": PersonBoothIconSolidClassic,
    "thin": PersonBoothIconThinClassic,
  },
  "duotone": {
    "default": PersonBoothIconDefaultDuotone,
    "light": PersonBoothIconLightDuotone,
    "regular": PersonBoothIconRegularDuotone,
    "thin": PersonBoothIconThinDuotone,
  },
  "sharp": {
    "light": PersonBoothIconLightSharp,
    "regular": PersonBoothIconRegularSharp,
    "solid": PersonBoothIconSolidSharp,
    "thin": PersonBoothIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonBoothIconLightSharpDuotone,
    "regular": PersonBoothIconRegularSharpDuotone,
    "solid": PersonBoothIconSolidSharpDuotone,
    "thin": PersonBoothIconThinSharpDuotone,
  },
};

export const PersonBoothIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
