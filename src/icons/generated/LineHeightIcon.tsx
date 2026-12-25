import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LineHeightIconLight as LineHeightIconLightClassic, LineHeightIconRegular as LineHeightIconRegularClassic, LineHeightIconSolid as LineHeightIconSolidClassic, LineHeightIconThin as LineHeightIconThinClassic } from "../static/classic/l.js";
import { LineHeightIconDefault as LineHeightIconDefaultDuotone, LineHeightIconLight as LineHeightIconLightDuotone, LineHeightIconRegular as LineHeightIconRegularDuotone, LineHeightIconThin as LineHeightIconThinDuotone } from "../static/duotone/l.js";
import { LineHeightIconLight as LineHeightIconLightSharp, LineHeightIconRegular as LineHeightIconRegularSharp, LineHeightIconSolid as LineHeightIconSolidSharp, LineHeightIconThin as LineHeightIconThinSharp } from "../static/sharp/l.js";
import { LineHeightIconLight as LineHeightIconLightSharpDuotone, LineHeightIconRegular as LineHeightIconRegularSharpDuotone, LineHeightIconSolid as LineHeightIconSolidSharpDuotone, LineHeightIconThin as LineHeightIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LineHeightIconLightClassic,
    "regular": LineHeightIconRegularClassic,
    "solid": LineHeightIconSolidClassic,
    "thin": LineHeightIconThinClassic,
  },
  "duotone": {
    "default": LineHeightIconDefaultDuotone,
    "light": LineHeightIconLightDuotone,
    "regular": LineHeightIconRegularDuotone,
    "thin": LineHeightIconThinDuotone,
  },
  "sharp": {
    "light": LineHeightIconLightSharp,
    "regular": LineHeightIconRegularSharp,
    "solid": LineHeightIconSolidSharp,
    "thin": LineHeightIconThinSharp,
  },
  "sharp-duotone": {
    "light": LineHeightIconLightSharpDuotone,
    "regular": LineHeightIconRegularSharpDuotone,
    "solid": LineHeightIconSolidSharpDuotone,
    "thin": LineHeightIconThinSharpDuotone,
  },
};

export const LineHeightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
