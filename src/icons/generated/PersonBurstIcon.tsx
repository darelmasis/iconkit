import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonBurstIconLight as PersonBurstIconLightClassic, PersonBurstIconRegular as PersonBurstIconRegularClassic, PersonBurstIconSolid as PersonBurstIconSolidClassic, PersonBurstIconThin as PersonBurstIconThinClassic } from "../static/classic/p.js";
import { PersonBurstIconDefault as PersonBurstIconDefaultDuotone, PersonBurstIconLight as PersonBurstIconLightDuotone, PersonBurstIconRegular as PersonBurstIconRegularDuotone, PersonBurstIconThin as PersonBurstIconThinDuotone } from "../static/duotone/p.js";
import { PersonBurstIconLight as PersonBurstIconLightSharp, PersonBurstIconRegular as PersonBurstIconRegularSharp, PersonBurstIconSolid as PersonBurstIconSolidSharp, PersonBurstIconThin as PersonBurstIconThinSharp } from "../static/sharp/p.js";
import { PersonBurstIconLight as PersonBurstIconLightSharpDuotone, PersonBurstIconRegular as PersonBurstIconRegularSharpDuotone, PersonBurstIconSolid as PersonBurstIconSolidSharpDuotone, PersonBurstIconThin as PersonBurstIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonBurstIconLightClassic,
    "regular": PersonBurstIconRegularClassic,
    "solid": PersonBurstIconSolidClassic,
    "thin": PersonBurstIconThinClassic,
  },
  "duotone": {
    "default": PersonBurstIconDefaultDuotone,
    "light": PersonBurstIconLightDuotone,
    "regular": PersonBurstIconRegularDuotone,
    "thin": PersonBurstIconThinDuotone,
  },
  "sharp": {
    "light": PersonBurstIconLightSharp,
    "regular": PersonBurstIconRegularSharp,
    "solid": PersonBurstIconSolidSharp,
    "thin": PersonBurstIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonBurstIconLightSharpDuotone,
    "regular": PersonBurstIconRegularSharpDuotone,
    "solid": PersonBurstIconSolidSharpDuotone,
    "thin": PersonBurstIconThinSharpDuotone,
  },
};

export const PersonBurstIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
