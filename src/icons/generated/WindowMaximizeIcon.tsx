import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WindowMaximizeIconLight as WindowMaximizeIconLightClassic, WindowMaximizeIconRegular as WindowMaximizeIconRegularClassic, WindowMaximizeIconSolid as WindowMaximizeIconSolidClassic, WindowMaximizeIconThin as WindowMaximizeIconThinClassic } from "../static/classic/w.js";
import { WindowMaximizeIconDefault as WindowMaximizeIconDefaultDuotone, WindowMaximizeIconLight as WindowMaximizeIconLightDuotone, WindowMaximizeIconRegular as WindowMaximizeIconRegularDuotone, WindowMaximizeIconThin as WindowMaximizeIconThinDuotone } from "../static/duotone/w.js";
import { WindowMaximizeIconLight as WindowMaximizeIconLightSharp, WindowMaximizeIconRegular as WindowMaximizeIconRegularSharp, WindowMaximizeIconSolid as WindowMaximizeIconSolidSharp, WindowMaximizeIconThin as WindowMaximizeIconThinSharp } from "../static/sharp/w.js";
import { WindowMaximizeIconLight as WindowMaximizeIconLightSharpDuotone, WindowMaximizeIconRegular as WindowMaximizeIconRegularSharpDuotone, WindowMaximizeIconSolid as WindowMaximizeIconSolidSharpDuotone, WindowMaximizeIconThin as WindowMaximizeIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WindowMaximizeIconLightClassic,
    "regular": WindowMaximizeIconRegularClassic,
    "solid": WindowMaximizeIconSolidClassic,
    "thin": WindowMaximizeIconThinClassic,
  },
  "duotone": {
    "default": WindowMaximizeIconDefaultDuotone,
    "light": WindowMaximizeIconLightDuotone,
    "regular": WindowMaximizeIconRegularDuotone,
    "thin": WindowMaximizeIconThinDuotone,
  },
  "sharp": {
    "light": WindowMaximizeIconLightSharp,
    "regular": WindowMaximizeIconRegularSharp,
    "solid": WindowMaximizeIconSolidSharp,
    "thin": WindowMaximizeIconThinSharp,
  },
  "sharp-duotone": {
    "light": WindowMaximizeIconLightSharpDuotone,
    "regular": WindowMaximizeIconRegularSharpDuotone,
    "solid": WindowMaximizeIconSolidSharpDuotone,
    "thin": WindowMaximizeIconThinSharpDuotone,
  },
};

export const WindowMaximizeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
