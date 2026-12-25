import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudExclamationIconLight as CloudExclamationIconLightClassic, CloudExclamationIconRegular as CloudExclamationIconRegularClassic, CloudExclamationIconSolid as CloudExclamationIconSolidClassic, CloudExclamationIconThin as CloudExclamationIconThinClassic } from "../static/classic/c.js";
import { CloudExclamationIconDefault as CloudExclamationIconDefaultDuotone, CloudExclamationIconLight as CloudExclamationIconLightDuotone, CloudExclamationIconRegular as CloudExclamationIconRegularDuotone, CloudExclamationIconThin as CloudExclamationIconThinDuotone } from "../static/duotone/c.js";
import { CloudExclamationIconLight as CloudExclamationIconLightSharp, CloudExclamationIconRegular as CloudExclamationIconRegularSharp, CloudExclamationIconSolid as CloudExclamationIconSolidSharp, CloudExclamationIconThin as CloudExclamationIconThinSharp } from "../static/sharp/c.js";
import { CloudExclamationIconLight as CloudExclamationIconLightSharpDuotone, CloudExclamationIconRegular as CloudExclamationIconRegularSharpDuotone, CloudExclamationIconSolid as CloudExclamationIconSolidSharpDuotone, CloudExclamationIconThin as CloudExclamationIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudExclamationIconLightClassic,
    "regular": CloudExclamationIconRegularClassic,
    "solid": CloudExclamationIconSolidClassic,
    "thin": CloudExclamationIconThinClassic,
  },
  "duotone": {
    "default": CloudExclamationIconDefaultDuotone,
    "light": CloudExclamationIconLightDuotone,
    "regular": CloudExclamationIconRegularDuotone,
    "thin": CloudExclamationIconThinDuotone,
  },
  "sharp": {
    "light": CloudExclamationIconLightSharp,
    "regular": CloudExclamationIconRegularSharp,
    "solid": CloudExclamationIconSolidSharp,
    "thin": CloudExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudExclamationIconLightSharpDuotone,
    "regular": CloudExclamationIconRegularSharpDuotone,
    "solid": CloudExclamationIconSolidSharpDuotone,
    "thin": CloudExclamationIconThinSharpDuotone,
  },
};

export const CloudExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
