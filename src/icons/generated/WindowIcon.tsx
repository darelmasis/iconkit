import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WindowIconLight as WindowIconLightClassic, WindowIconRegular as WindowIconRegularClassic, WindowIconSolid as WindowIconSolidClassic, WindowIconThin as WindowIconThinClassic } from "../static/classic/w.js";
import { WindowIconDefault as WindowIconDefaultDuotone, WindowIconLight as WindowIconLightDuotone, WindowIconRegular as WindowIconRegularDuotone, WindowIconThin as WindowIconThinDuotone } from "../static/duotone/w.js";
import { WindowIconLight as WindowIconLightSharp, WindowIconRegular as WindowIconRegularSharp, WindowIconSolid as WindowIconSolidSharp, WindowIconThin as WindowIconThinSharp } from "../static/sharp/w.js";
import { WindowIconLight as WindowIconLightSharpDuotone, WindowIconRegular as WindowIconRegularSharpDuotone, WindowIconSolid as WindowIconSolidSharpDuotone, WindowIconThin as WindowIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WindowIconLightClassic,
    "regular": WindowIconRegularClassic,
    "solid": WindowIconSolidClassic,
    "thin": WindowIconThinClassic,
  },
  "duotone": {
    "default": WindowIconDefaultDuotone,
    "light": WindowIconLightDuotone,
    "regular": WindowIconRegularDuotone,
    "thin": WindowIconThinDuotone,
  },
  "sharp": {
    "light": WindowIconLightSharp,
    "regular": WindowIconRegularSharp,
    "solid": WindowIconSolidSharp,
    "thin": WindowIconThinSharp,
  },
  "sharp-duotone": {
    "light": WindowIconLightSharpDuotone,
    "regular": WindowIconRegularSharpDuotone,
    "solid": WindowIconSolidSharpDuotone,
    "thin": WindowIconThinSharpDuotone,
  },
};

export const WindowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
