import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WindowAltIconLight as WindowAltIconLightClassic, WindowAltIconRegular as WindowAltIconRegularClassic, WindowAltIconSolid as WindowAltIconSolidClassic, WindowAltIconThin as WindowAltIconThinClassic } from "../static/classic/w.js";
import { WindowAltIconDefault as WindowAltIconDefaultDuotone, WindowAltIconLight as WindowAltIconLightDuotone, WindowAltIconRegular as WindowAltIconRegularDuotone, WindowAltIconThin as WindowAltIconThinDuotone } from "../static/duotone/w.js";
import { WindowAltIconLight as WindowAltIconLightSharp, WindowAltIconRegular as WindowAltIconRegularSharp, WindowAltIconSolid as WindowAltIconSolidSharp, WindowAltIconThin as WindowAltIconThinSharp } from "../static/sharp/w.js";
import { WindowAltIconLight as WindowAltIconLightSharpDuotone, WindowAltIconRegular as WindowAltIconRegularSharpDuotone, WindowAltIconSolid as WindowAltIconSolidSharpDuotone, WindowAltIconThin as WindowAltIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WindowAltIconLightClassic,
    "regular": WindowAltIconRegularClassic,
    "solid": WindowAltIconSolidClassic,
    "thin": WindowAltIconThinClassic,
  },
  "duotone": {
    "default": WindowAltIconDefaultDuotone,
    "light": WindowAltIconLightDuotone,
    "regular": WindowAltIconRegularDuotone,
    "thin": WindowAltIconThinDuotone,
  },
  "sharp": {
    "light": WindowAltIconLightSharp,
    "regular": WindowAltIconRegularSharp,
    "solid": WindowAltIconSolidSharp,
    "thin": WindowAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": WindowAltIconLightSharpDuotone,
    "regular": WindowAltIconRegularSharpDuotone,
    "solid": WindowAltIconSolidSharpDuotone,
    "thin": WindowAltIconThinSharpDuotone,
  },
};

export const WindowAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
