import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CheckDoubleIconLight as CheckDoubleIconLightClassic, CheckDoubleIconRegular as CheckDoubleIconRegularClassic, CheckDoubleIconSolid as CheckDoubleIconSolidClassic, CheckDoubleIconThin as CheckDoubleIconThinClassic } from "../static/classic/c.js";
import { CheckDoubleIconDefault as CheckDoubleIconDefaultDuotone, CheckDoubleIconLight as CheckDoubleIconLightDuotone, CheckDoubleIconRegular as CheckDoubleIconRegularDuotone, CheckDoubleIconThin as CheckDoubleIconThinDuotone } from "../static/duotone/c.js";
import { CheckDoubleIconLight as CheckDoubleIconLightSharp, CheckDoubleIconRegular as CheckDoubleIconRegularSharp, CheckDoubleIconSolid as CheckDoubleIconSolidSharp, CheckDoubleIconThin as CheckDoubleIconThinSharp } from "../static/sharp/c.js";
import { CheckDoubleIconLight as CheckDoubleIconLightSharpDuotone, CheckDoubleIconRegular as CheckDoubleIconRegularSharpDuotone, CheckDoubleIconSolid as CheckDoubleIconSolidSharpDuotone, CheckDoubleIconThin as CheckDoubleIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CheckDoubleIconLightClassic,
    "regular": CheckDoubleIconRegularClassic,
    "solid": CheckDoubleIconSolidClassic,
    "thin": CheckDoubleIconThinClassic,
  },
  "duotone": {
    "default": CheckDoubleIconDefaultDuotone,
    "light": CheckDoubleIconLightDuotone,
    "regular": CheckDoubleIconRegularDuotone,
    "thin": CheckDoubleIconThinDuotone,
  },
  "sharp": {
    "light": CheckDoubleIconLightSharp,
    "regular": CheckDoubleIconRegularSharp,
    "solid": CheckDoubleIconSolidSharp,
    "thin": CheckDoubleIconThinSharp,
  },
  "sharp-duotone": {
    "light": CheckDoubleIconLightSharpDuotone,
    "regular": CheckDoubleIconRegularSharpDuotone,
    "solid": CheckDoubleIconSolidSharpDuotone,
    "thin": CheckDoubleIconThinSharpDuotone,
  },
};

export const CheckDoubleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
