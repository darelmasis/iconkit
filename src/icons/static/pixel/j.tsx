import { forwardRef } from "react";
import { IconBase } from "../../../core/IconBase.js";
import type { StaticIconProps } from "../../../core/icon.types.js";

export const JoystickIconRegular = /* @__PURE__ */ forwardRef<SVGSVGElement, StaticIconProps>(
  (props, ref) => (
    <IconBase
      {...props}
      ref={ref}
      viewBox="0 0 448 560"
      html={"<path d=\"M140 476V420H308V476H140ZM84 420V252H140V420H84ZM308 420V252H364V420H308ZM140 252V196H196V140H56V84H196V28H252V84H392V140H252V196H308V252H140ZM0 84V-84H448V84H392V-28H56V84H0Z\" fill=\"currentColor\" transform=\"translate(0 490) scale(1 -1)\" />"}
    />
  ),
);
