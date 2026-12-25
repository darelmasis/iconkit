import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { NonBinaryIconLight as NonBinaryIconLightClassic, NonBinaryIconRegular as NonBinaryIconRegularClassic, NonBinaryIconSolid as NonBinaryIconSolidClassic, NonBinaryIconThin as NonBinaryIconThinClassic } from "../static/classic/n.js";
import { NonBinaryIconDefault as NonBinaryIconDefaultDuotone, NonBinaryIconLight as NonBinaryIconLightDuotone, NonBinaryIconRegular as NonBinaryIconRegularDuotone, NonBinaryIconThin as NonBinaryIconThinDuotone } from "../static/duotone/n.js";
import { NonBinaryIconLight as NonBinaryIconLightSharp, NonBinaryIconRegular as NonBinaryIconRegularSharp, NonBinaryIconSolid as NonBinaryIconSolidSharp, NonBinaryIconThin as NonBinaryIconThinSharp } from "../static/sharp/n.js";
import { NonBinaryIconLight as NonBinaryIconLightSharpDuotone, NonBinaryIconRegular as NonBinaryIconRegularSharpDuotone, NonBinaryIconSolid as NonBinaryIconSolidSharpDuotone, NonBinaryIconThin as NonBinaryIconThinSharpDuotone } from "../static/sharp-duotone/n.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": NonBinaryIconLightClassic,
    "regular": NonBinaryIconRegularClassic,
    "solid": NonBinaryIconSolidClassic,
    "thin": NonBinaryIconThinClassic,
  },
  "duotone": {
    "default": NonBinaryIconDefaultDuotone,
    "light": NonBinaryIconLightDuotone,
    "regular": NonBinaryIconRegularDuotone,
    "thin": NonBinaryIconThinDuotone,
  },
  "sharp": {
    "light": NonBinaryIconLightSharp,
    "regular": NonBinaryIconRegularSharp,
    "solid": NonBinaryIconSolidSharp,
    "thin": NonBinaryIconThinSharp,
  },
  "sharp-duotone": {
    "light": NonBinaryIconLightSharpDuotone,
    "regular": NonBinaryIconRegularSharpDuotone,
    "solid": NonBinaryIconSolidSharpDuotone,
    "thin": NonBinaryIconThinSharpDuotone,
  },
};

export const NonBinaryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
