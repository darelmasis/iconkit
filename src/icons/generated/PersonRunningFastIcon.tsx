import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonRunningFastIconLight as PersonRunningFastIconLightClassic, PersonRunningFastIconRegular as PersonRunningFastIconRegularClassic, PersonRunningFastIconSolid as PersonRunningFastIconSolidClassic, PersonRunningFastIconThin as PersonRunningFastIconThinClassic } from "../static/classic/p.js";
import { PersonRunningFastIconDefault as PersonRunningFastIconDefaultDuotone, PersonRunningFastIconLight as PersonRunningFastIconLightDuotone, PersonRunningFastIconRegular as PersonRunningFastIconRegularDuotone, PersonRunningFastIconThin as PersonRunningFastIconThinDuotone } from "../static/duotone/p.js";
import { PersonRunningFastIconLight as PersonRunningFastIconLightSharp, PersonRunningFastIconRegular as PersonRunningFastIconRegularSharp, PersonRunningFastIconSolid as PersonRunningFastIconSolidSharp, PersonRunningFastIconThin as PersonRunningFastIconThinSharp } from "../static/sharp/p.js";
import { PersonRunningFastIconLight as PersonRunningFastIconLightSharpDuotone, PersonRunningFastIconRegular as PersonRunningFastIconRegularSharpDuotone, PersonRunningFastIconSolid as PersonRunningFastIconSolidSharpDuotone, PersonRunningFastIconThin as PersonRunningFastIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonRunningFastIconLightClassic,
    "regular": PersonRunningFastIconRegularClassic,
    "solid": PersonRunningFastIconSolidClassic,
    "thin": PersonRunningFastIconThinClassic,
  },
  "duotone": {
    "default": PersonRunningFastIconDefaultDuotone,
    "light": PersonRunningFastIconLightDuotone,
    "regular": PersonRunningFastIconRegularDuotone,
    "thin": PersonRunningFastIconThinDuotone,
  },
  "sharp": {
    "light": PersonRunningFastIconLightSharp,
    "regular": PersonRunningFastIconRegularSharp,
    "solid": PersonRunningFastIconSolidSharp,
    "thin": PersonRunningFastIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonRunningFastIconLightSharpDuotone,
    "regular": PersonRunningFastIconRegularSharpDuotone,
    "solid": PersonRunningFastIconSolidSharpDuotone,
    "thin": PersonRunningFastIconThinSharpDuotone,
  },
};

export const PersonRunningFastIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
