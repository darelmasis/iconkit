import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WindowFrameOpenIconLight as WindowFrameOpenIconLightClassic, WindowFrameOpenIconRegular as WindowFrameOpenIconRegularClassic, WindowFrameOpenIconSolid as WindowFrameOpenIconSolidClassic, WindowFrameOpenIconThin as WindowFrameOpenIconThinClassic } from "../static/classic/w.js";
import { WindowFrameOpenIconDefault as WindowFrameOpenIconDefaultDuotone, WindowFrameOpenIconLight as WindowFrameOpenIconLightDuotone, WindowFrameOpenIconRegular as WindowFrameOpenIconRegularDuotone, WindowFrameOpenIconThin as WindowFrameOpenIconThinDuotone } from "../static/duotone/w.js";
import { WindowFrameOpenIconLight as WindowFrameOpenIconLightSharp, WindowFrameOpenIconRegular as WindowFrameOpenIconRegularSharp, WindowFrameOpenIconSolid as WindowFrameOpenIconSolidSharp, WindowFrameOpenIconThin as WindowFrameOpenIconThinSharp } from "../static/sharp/w.js";
import { WindowFrameOpenIconLight as WindowFrameOpenIconLightSharpDuotone, WindowFrameOpenIconRegular as WindowFrameOpenIconRegularSharpDuotone, WindowFrameOpenIconSolid as WindowFrameOpenIconSolidSharpDuotone, WindowFrameOpenIconThin as WindowFrameOpenIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WindowFrameOpenIconLightClassic,
    "regular": WindowFrameOpenIconRegularClassic,
    "solid": WindowFrameOpenIconSolidClassic,
    "thin": WindowFrameOpenIconThinClassic,
  },
  "duotone": {
    "default": WindowFrameOpenIconDefaultDuotone,
    "light": WindowFrameOpenIconLightDuotone,
    "regular": WindowFrameOpenIconRegularDuotone,
    "thin": WindowFrameOpenIconThinDuotone,
  },
  "sharp": {
    "light": WindowFrameOpenIconLightSharp,
    "regular": WindowFrameOpenIconRegularSharp,
    "solid": WindowFrameOpenIconSolidSharp,
    "thin": WindowFrameOpenIconThinSharp,
  },
  "sharp-duotone": {
    "light": WindowFrameOpenIconLightSharpDuotone,
    "regular": WindowFrameOpenIconRegularSharpDuotone,
    "solid": WindowFrameOpenIconSolidSharpDuotone,
    "thin": WindowFrameOpenIconThinSharpDuotone,
  },
};

export const WindowFrameOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
