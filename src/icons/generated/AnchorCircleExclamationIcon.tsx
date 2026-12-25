import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AnchorCircleExclamationIconLight as AnchorCircleExclamationIconLightClassic, AnchorCircleExclamationIconRegular as AnchorCircleExclamationIconRegularClassic, AnchorCircleExclamationIconSolid as AnchorCircleExclamationIconSolidClassic, AnchorCircleExclamationIconThin as AnchorCircleExclamationIconThinClassic } from "../static/classic/a.js";
import { AnchorCircleExclamationIconDefault as AnchorCircleExclamationIconDefaultDuotone, AnchorCircleExclamationIconLight as AnchorCircleExclamationIconLightDuotone, AnchorCircleExclamationIconRegular as AnchorCircleExclamationIconRegularDuotone, AnchorCircleExclamationIconThin as AnchorCircleExclamationIconThinDuotone } from "../static/duotone/a.js";
import { AnchorCircleExclamationIconLight as AnchorCircleExclamationIconLightSharp, AnchorCircleExclamationIconRegular as AnchorCircleExclamationIconRegularSharp, AnchorCircleExclamationIconSolid as AnchorCircleExclamationIconSolidSharp, AnchorCircleExclamationIconThin as AnchorCircleExclamationIconThinSharp } from "../static/sharp/a.js";
import { AnchorCircleExclamationIconLight as AnchorCircleExclamationIconLightSharpDuotone, AnchorCircleExclamationIconRegular as AnchorCircleExclamationIconRegularSharpDuotone, AnchorCircleExclamationIconSolid as AnchorCircleExclamationIconSolidSharpDuotone, AnchorCircleExclamationIconThin as AnchorCircleExclamationIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AnchorCircleExclamationIconLightClassic,
    "regular": AnchorCircleExclamationIconRegularClassic,
    "solid": AnchorCircleExclamationIconSolidClassic,
    "thin": AnchorCircleExclamationIconThinClassic,
  },
  "duotone": {
    "default": AnchorCircleExclamationIconDefaultDuotone,
    "light": AnchorCircleExclamationIconLightDuotone,
    "regular": AnchorCircleExclamationIconRegularDuotone,
    "thin": AnchorCircleExclamationIconThinDuotone,
  },
  "sharp": {
    "light": AnchorCircleExclamationIconLightSharp,
    "regular": AnchorCircleExclamationIconRegularSharp,
    "solid": AnchorCircleExclamationIconSolidSharp,
    "thin": AnchorCircleExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": AnchorCircleExclamationIconLightSharpDuotone,
    "regular": AnchorCircleExclamationIconRegularSharpDuotone,
    "solid": AnchorCircleExclamationIconSolidSharpDuotone,
    "thin": AnchorCircleExclamationIconThinSharpDuotone,
  },
};

export const AnchorCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
