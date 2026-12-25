import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WindowFrameIconLight as WindowFrameIconLightClassic, WindowFrameIconRegular as WindowFrameIconRegularClassic, WindowFrameIconSolid as WindowFrameIconSolidClassic, WindowFrameIconThin as WindowFrameIconThinClassic } from "../static/classic/w.js";
import { WindowFrameIconDefault as WindowFrameIconDefaultDuotone, WindowFrameIconLight as WindowFrameIconLightDuotone, WindowFrameIconRegular as WindowFrameIconRegularDuotone, WindowFrameIconThin as WindowFrameIconThinDuotone } from "../static/duotone/w.js";
import { WindowFrameIconLight as WindowFrameIconLightSharp, WindowFrameIconRegular as WindowFrameIconRegularSharp, WindowFrameIconSolid as WindowFrameIconSolidSharp, WindowFrameIconThin as WindowFrameIconThinSharp } from "../static/sharp/w.js";
import { WindowFrameIconLight as WindowFrameIconLightSharpDuotone, WindowFrameIconRegular as WindowFrameIconRegularSharpDuotone, WindowFrameIconSolid as WindowFrameIconSolidSharpDuotone, WindowFrameIconThin as WindowFrameIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WindowFrameIconLightClassic,
    "regular": WindowFrameIconRegularClassic,
    "solid": WindowFrameIconSolidClassic,
    "thin": WindowFrameIconThinClassic,
  },
  "duotone": {
    "default": WindowFrameIconDefaultDuotone,
    "light": WindowFrameIconLightDuotone,
    "regular": WindowFrameIconRegularDuotone,
    "thin": WindowFrameIconThinDuotone,
  },
  "sharp": {
    "light": WindowFrameIconLightSharp,
    "regular": WindowFrameIconRegularSharp,
    "solid": WindowFrameIconSolidSharp,
    "thin": WindowFrameIconThinSharp,
  },
  "sharp-duotone": {
    "light": WindowFrameIconLightSharpDuotone,
    "regular": WindowFrameIconRegularSharpDuotone,
    "solid": WindowFrameIconSolidSharpDuotone,
    "thin": WindowFrameIconThinSharpDuotone,
  },
};

export const WindowFrameIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
