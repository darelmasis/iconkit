import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WindowRestoreIconLight as WindowRestoreIconLightClassic, WindowRestoreIconRegular as WindowRestoreIconRegularClassic, WindowRestoreIconSolid as WindowRestoreIconSolidClassic, WindowRestoreIconThin as WindowRestoreIconThinClassic } from "../static/classic/w.js";
import { WindowRestoreIconDefault as WindowRestoreIconDefaultDuotone, WindowRestoreIconLight as WindowRestoreIconLightDuotone, WindowRestoreIconRegular as WindowRestoreIconRegularDuotone, WindowRestoreIconThin as WindowRestoreIconThinDuotone } from "../static/duotone/w.js";
import { WindowRestoreIconLight as WindowRestoreIconLightSharp, WindowRestoreIconRegular as WindowRestoreIconRegularSharp, WindowRestoreIconSolid as WindowRestoreIconSolidSharp, WindowRestoreIconThin as WindowRestoreIconThinSharp } from "../static/sharp/w.js";
import { WindowRestoreIconLight as WindowRestoreIconLightSharpDuotone, WindowRestoreIconRegular as WindowRestoreIconRegularSharpDuotone, WindowRestoreIconSolid as WindowRestoreIconSolidSharpDuotone, WindowRestoreIconThin as WindowRestoreIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WindowRestoreIconLightClassic,
    "regular": WindowRestoreIconRegularClassic,
    "solid": WindowRestoreIconSolidClassic,
    "thin": WindowRestoreIconThinClassic,
  },
  "duotone": {
    "default": WindowRestoreIconDefaultDuotone,
    "light": WindowRestoreIconLightDuotone,
    "regular": WindowRestoreIconRegularDuotone,
    "thin": WindowRestoreIconThinDuotone,
  },
  "sharp": {
    "light": WindowRestoreIconLightSharp,
    "regular": WindowRestoreIconRegularSharp,
    "solid": WindowRestoreIconSolidSharp,
    "thin": WindowRestoreIconThinSharp,
  },
  "sharp-duotone": {
    "light": WindowRestoreIconLightSharpDuotone,
    "regular": WindowRestoreIconRegularSharpDuotone,
    "solid": WindowRestoreIconSolidSharpDuotone,
    "thin": WindowRestoreIconThinSharpDuotone,
  },
};

export const WindowRestoreIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
