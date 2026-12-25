import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EjectIconLight as EjectIconLightClassic, EjectIconRegular as EjectIconRegularClassic, EjectIconSolid as EjectIconSolidClassic, EjectIconThin as EjectIconThinClassic } from "../static/classic/e.js";
import { EjectIconDefault as EjectIconDefaultDuotone, EjectIconLight as EjectIconLightDuotone, EjectIconRegular as EjectIconRegularDuotone, EjectIconThin as EjectIconThinDuotone } from "../static/duotone/e.js";
import { EjectIconLight as EjectIconLightSharp, EjectIconRegular as EjectIconRegularSharp, EjectIconSolid as EjectIconSolidSharp, EjectIconThin as EjectIconThinSharp } from "../static/sharp/e.js";
import { EjectIconLight as EjectIconLightSharpDuotone, EjectIconRegular as EjectIconRegularSharpDuotone, EjectIconSolid as EjectIconSolidSharpDuotone, EjectIconThin as EjectIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EjectIconLightClassic,
    "regular": EjectIconRegularClassic,
    "solid": EjectIconSolidClassic,
    "thin": EjectIconThinClassic,
  },
  "duotone": {
    "default": EjectIconDefaultDuotone,
    "light": EjectIconLightDuotone,
    "regular": EjectIconRegularDuotone,
    "thin": EjectIconThinDuotone,
  },
  "sharp": {
    "light": EjectIconLightSharp,
    "regular": EjectIconRegularSharp,
    "solid": EjectIconSolidSharp,
    "thin": EjectIconThinSharp,
  },
  "sharp-duotone": {
    "light": EjectIconLightSharpDuotone,
    "regular": EjectIconRegularSharpDuotone,
    "solid": EjectIconSolidSharpDuotone,
    "thin": EjectIconThinSharpDuotone,
  },
};

export const EjectIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
